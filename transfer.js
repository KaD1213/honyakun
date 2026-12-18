'use strict';
// The share format is a whitelist. Never put a backup, local ids or progress into a URL.
const deckType='honyakun-cards', linkLimit=1900, fileLimit=10*1024*1024, unpackLimit=128*1024;
function makeDeck(state,scope,chosen){
  const rows=state.cards.filter(c=>scope==='*'||(scope==='+'?chosen.has(c.id):(c.groupId||'')===scope));
  const used=new Set(rows.map(c=>c.groupId).filter(Boolean));
  const groups=state.groups.filter(g=>used.has(g.id));
  const index=new Map(groups.map((g,i)=>[g.id,i+1]));
  return {type:deckType,version:1,groups:groups.map(g=>[g.name,g.color]),
    cards:rows.map(c=>[c.original,c.translation,c.from||'auto',c.to,index.get(c.groupId)||0])};
}
function unpackDeck(payload){
  if(payload?.type!==deckType||payload.version!==1||!Array.isArray(payload.groups)||
    !Array.isArray(payload.cards)||!payload.cards.length||payload.groups.length>payload.cards.length)throw Error();
  const groups=payload.groups.map((g,i)=>{
    if(!Array.isArray(g)||g.length!==2)throw Error();
    return {name:g[0],color:g[1],id:String(i+1)};
  });
  const cards=payload.cards.map(row=>{
    if(!Array.isArray(row)||row.length!==5)throw Error();
    const [original,translation,from,to,n]=row;
    if(!Number.isInteger(n)||n<0||n>groups.length)throw Error();
    return {original,translation,from,to,groupId:n?String(n):''};
  });
  return {groups,cards,history:[]};
}
async function zipped(bytes,decode){
  const converter=decode?new DecompressionStream('gzip'):new CompressionStream('gzip');
  const reader=new Blob([bytes]).stream().pipeThrough(converter).getReader();
  const chunks=[];let length=0;
  for(;;){
    const {value,done}=await reader.read();
    if(done)break;
    length+=value.byteLength;
    if(length>unpackLimit){await reader.cancel();throw Error();}
    chunks.push(value);
  }
  return new Uint8Array(await new Blob(chunks).arrayBuffer());
}
async function makeLink(json){
  let bytes=textEncoder.encode(json),mode='r';
  if(bytes.length>unpackLimit)return '';
  if(typeof CompressionStream!=='undefined'&&typeof DecompressionStream!=='undefined'){
    try{
      const compressed=await zipped(bytes,false);
      if(compressed.length<bytes.length){bytes=compressed;mode='z'}
    }catch{}
  }
  if(bytes.length>linkLimit)return '';
  const encoded=btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  const url=appURL+'#deck='+mode+encoded;
  return url.length<=linkLimit?url:'';
}
async function parseLink(token){
  if(token.length>linkLimit||!/^[rz][A-Za-z0-9_-]+$/.test(token))throw Error();
  let bytes=Uint8Array.from(atob(token.slice(1).replaceAll('-','+').replaceAll('_','/')),x=>x.charCodeAt(0));
  if(token[0]==='z')bytes=await zipped(bytes,true);
  return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
}
function normalizeIncoming(payload,requireCards=false){
  const shared=payload?.type===deckType;
  if(requireCards&&!shared)throw Error();
  const state=shared?unpackDeck(payload):payload;
  if(!state||!Array.isArray(state.cards)||!Array.isArray(state.history)||!Array.isArray(state.groups??[]))throw Error();
  const validLang=code=>typeof code==='string'&&/^[a-z]{2,4}(-[a-z0-9]{2,8}){0,2}$/i.test(code);
  const groups=[],ids=new Set(),names=new Set();
  for(const g of state.groups??[]){
    if(typeof g.id!=='string'||!g.id||ids.has(g.id)||typeof g.name!=='string'||!g.name.trim()||g.name.length>32)throw Error();
    const key=groupKey(g.name);
    if(['すべて','未分類'].includes(key)||names.has(key))throw Error();
    ids.add(g.id);names.add(key);
    groups.push({id:g.id,name:g.name.trim(),color:Number.isInteger(g.color)&&palette[g.color]?g.color:0});
  }
  const now=Date.now(),read=(row,card)=>{
    if(!['original','translation'].every(k=>typeof row[k]==='string'&&row[k].trim()&&row[k].length<=12000)
      ||!validLang(row.to)||!validLang(row.from||'auto'))throw Error();
    const item={original:row.original,translation:row.translation,from:row.from||'auto',to:row.to,
      sourceChoice:validLang(row.sourceChoice)?row.sourceChoice:row.from||'auto',id:newId(),
      at:!shared&&Number.isFinite(row.at)&&Math.abs(row.at)<8.64e15?row.at:now};
    if(card){
      item.learned=!shared&&row.learned===true;
      if(!shared){for(const field of ["attempts","mistakes","streak"]){if(Number.isSafeInteger(row[field])&&row[field]>=0)item[field]=row[field]}if(Number.isFinite(row.lastReview)&&row.lastReview>=0)item.lastReview=row.lastReview;}
      item.groupId=ids.has(row.groupId)?row.groupId:'';
    }
    return item;
  };
  return {shared,groups,cards:state.cards.map(v=>read(v,true)),history:state.history.map(v=>read(v,false))};
}
function planImport(current,batch){
  const groups=current.groups.slice(),lookup=new Map(groups.map(g=>[groupKey(g.name),g.id]));
  const groupMap=new Map();
  const key=c=>JSON.stringify([c.from||'auto',c.to,c.original,c.translation]);
  function unique(existing,items){
    const used=new Set(existing.map(key));
    return items.filter(item=>{
      const k=key(item);
      if(used.has(k))return false;
      used.add(k);return true;
    });
  }
  const additions=unique(current.cards,batch.cards),history=unique(current.history,batch.history);
  const wanted=new Set(additions.map(c=>c.groupId));
  for(const group of batch.groups){
    if(batch.shared&&!wanted.has(group.id))continue;
    const name=groupKey(group.name);
    if(!lookup.has(name)){
      const next={...group,id:newId()};
      groups.push(next);lookup.set(name,next.id);
    }
    groupMap.set(group.id,lookup.get(name));
  }
  const cards=additions.map(c=>({...c,groupId:groupMap.get(c.groupId)||''}));
  const merge=(before,after)=>after.length?[...after,...before].sort((a,b)=>b.at-a.at):before;
  return {cards,history,newGroups:groups.length-current.groups.length,
    next:{...current,groups,cards:merge(current.cards,cards),history:merge(current.history,history)}};
}
const exchange=byId('deck-share'),migration=byId('migrate'),incoming=byId('incoming');
const scopeSelect=byId('deck-scope');
let outbound=null,buildId=0,pendingImport=null,routeId=0;
function previewRows(container,items,groups){
  const groupNames=new Map(groups.map(g=>[g.id,g.name]));
  container.replaceChildren();
  if(!items.length)return;
  let count=0;
  function append(){
    for(const entry of items.slice(count,count+20)){
      const row=node('div','deck-row');
      const label=groupNames.get(entry.groupId);
      if(label)row.append(node('small','',label));
      const a=node('b','',entry.original),b=node('span','',entry.translation);
      a.dir=b.dir='auto';
      row.append(a,b);container.append(row);count++;
    }
    if(count<items.length){
      const more=node('button','story-link','さらに表示（残り'+(items.length-count)+'枚）');
      more.onclick=()=>{more.remove();append()};container.append(more);
    }
  }
  append();container.scrollTop=0;
}
function deckMode(receive){
  byId('deck-out').setAttribute('aria-pressed',String(!receive));
  byId('deck-in').setAttribute('aria-pressed',String(receive));
  byId('out-panel').hidden=receive;
  byId('in-panel').hidden=!receive;
  byId('deck-error').textContent='';
  if(!receive)buildDeck();
}
function openDeck(receive=false){
  byId('sharing').close();
  const counts=new Map();
  for(const c of data.cards)counts.set(c.groupId||'',1+(counts.get(c.groupId||'')||0));
  const opts=[new Option('すべてのカード（'+data.cards.length+'枚）','*')];
  if(selecting&&selectedCards.size)opts.push(new Option('選択したカード（'+selectedCards.size+'枚）','+'));
  for(const g of [...data.groups,{id:'',name:'未分類'}])
    opts.push(new Option(g.name+'（'+(counts.get(g.id)||0)+'枚）',g.id));
  scopeSelect.replaceChildren(...opts);
  scopeSelect.value=selecting&&selectedCards.size?'+':currentGroup??'*';
  deckMode(receive||!data.cards.length);
  exchange.showModal();
}
on('deck-open',()=>openDeck());
on('deck-from-share',()=>openDeck());
on('deck-out',()=>deckMode(false));
on('deck-in',()=>deckMode(true));
scopeSelect.onchange=buildDeck;
exchange.addEventListener('close',()=>{
  ++buildId;outbound=null;
  byId('deck-link-text').value=byId('deck-paste').value='';
  byId('deck-preview').replaceChildren();
});
async function buildDeck(){
  const id=++buildId;
  outbound=null;
  const payload=makeDeck(data,scopeSelect.value,selectedCards);
  const info=byId('deck-info'),copy=byId('deck-copy'),send=byId('deck-send'),download=byId('deck-download');
  byId('deck-link-text').hidden=true;
  copy.hidden=send.hidden=download.hidden=true;
  byId('deck-privacy').hidden=!payload.cards.length;
  const list=byId('deck-preview');list.replaceChildren();
  if(!payload.cards.length){info.textContent='この範囲にカードはありません。';return;}
  const content=unpackDeck(payload);
  previewRows(list,content.cards,content.groups);
  info.textContent='リンクを準備中…';
  const json=JSON.stringify(payload),url=await makeLink(json);
  if(id!==buildId)return;
  const file=new File([json],'honyakun-cards-'+payload.cards.length+'.json',{type:'application/json'});
  outbound={file,url};
  info.textContent=url?'リンクを開くと、相手が内容を確認して追加できます。':'リンクに収まらないため、ファイルで共有してください。';
  download.hidden=false;
  copy.hidden=!url;
  let fileShare=false;
  try{fileShare=!!navigator.canShare?.({files:[file]})}catch{}
  send.hidden=!navigator.share||(!url&&!fileShare);
  send.lastChild.textContent=url?'共有する':'ファイルを共有';
}
on('deck-copy',async()=>{
  const link=outbound?.url;if(!link)return;
  try{await navigator.clipboard.writeText(link);notify('カードのリンクをコピーしました');}
  catch{
    if(outbound?.url!==link)return;
    const box=byId('deck-link-text');box.hidden=false;box.value=link;box.focus();box.select();
    byId('deck-info').textContent='表示されたリンクをコピーしてください。';
  }
});
on('deck-send',async()=>{
  if(!outbound)return;
  const {url,file}=outbound;
  try{await navigator.share(url?{title:'ほんやくんのカード',url}:{files:[file]});}
  catch(e){if(e.name!=='AbortError')notify('リンクのコピーかファイル保存をお試しください');}
});
on('deck-download',()=>{
  if(!outbound)return;
  const a=node('a'),url=URL.createObjectURL(outbound.file);
  a.href=url;a.download=outbound.file.name;exchange.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
});
function openMigration(){
  byId('options').close();exchange.close();
  byId('migrate-error').textContent='';
  migration.showModal();
}
byId('netlify-notice').hidden=!onNetlify;
byId('legacy-open').hidden=byId('migrate-in').hidden=onNetlify;
on('legacy-export',()=>byId('export').click());
on('legacy-open',openMigration);
on('migrate-in',openMigration);
migration.addEventListener('close',()=>byId('legacy-text').value='');
function sharedBrowserNotice(batch){
  return batch.shared&&/Line\/|Instagram|FBAN|FBAV/i.test(navigator.userAgent);
}
function reviewIncoming(batch){
  const plan=planImport(readData(),batch);
  pendingImport=batch;
  byId('incoming-title').textContent=batch.shared?'カードを受け取る':'データを取り込む';
  const summary=byId('incoming-heading');
  summary.replaceChildren(node('strong','',batch.shared?'カード '+batch.cards.length+'枚':'カード '+batch.cards.length+'枚 ・ 履歴 '+batch.history.length+'件'));
  if(batch.groups.length)summary.append(node('p','',batch.groups.map(g=>g.name).join('、')));
  previewRows(byId('incoming-list'),batch.cards,batch.groups);
  const amount=plan.cards.length+plan.newGroups+plan.history.length;
  const added=['カード '+plan.cards.length+'枚'];
  if(plan.history.length)added.push('履歴 '+plan.history.length+'件');
  if(plan.newGroups)added.push('グループ '+plan.newGroups+'件');
  byId('incoming-notice').textContent=amount?added.join('、')+'を追加します。重複はスキップし、今のカードや習得状況はそのまま残します。':'追加する新しいデータはありません。';
  if(sharedBrowserNotice(batch))byId('incoming-notice').append(node('br'),document.createTextNode('普段のブラウザに保存するには、届いたリンクを Safari や Chrome で開いてください。'));
  byId('incoming-add').disabled=!amount;
  byId('incoming-error').textContent='';
  incoming.showModal();
}
incoming.addEventListener('close',()=>{
  pendingImport=null;
  byId('incoming-list').replaceChildren();byId('incoming-heading').replaceChildren();
});
on('incoming-add',()=>{
  if(!pendingImport)return;
  const shared=pendingImport.shared;
  let plan;
  const ok=updateData(prev=>{
    plan=planImport(prev,pendingImport);
    return plan.next;
  });
  if(!ok){
    byId('incoming-error').textContent='保存に失敗しました。ブラウザの空き容量を確認してください。';
    return;
  }
  for(const modal of [incoming,exchange,migration,byId('options')])modal.close();
  const groupSet=new Set(plan.cards.map(c=>c.groupId));
  const group=shared&&groupSet.size===1?plan.cards[0].groupId:null;
  const destination=plan.cards.length||shared?'cards':'history';
  if(location.hash!=='#'+destination){
    history.replaceState(null,'','#'+destination);
    showPage();
  }
  if(destination==='cards')switchGroup(group);
  else{byId('history-search').value='';renderHistory()}
  syncBookmarks();window.scrollTo(0,0);
  notify(shared?plan.cards.length+'枚を追加しました':'カード '+plan.cards.length+'枚、履歴 '+plan.history.length+'件を追加しました');
});
function loadFile(cardsOnly){
  const picker=byId('file');
  const host=exchange.open?exchange:migration.open?migration:byId('options');
  host.append(picker);
  picker.value='';
  picker.onchange=async()=>{
    const file=picker.files[0];
    if(!file)return;
    picker.value='';
    if(!host.open)return;
    const error=exchange.open?byId('deck-error'):migration.open?byId('migrate-error'):null;
    if(error)error.textContent='';
    try{
      if(file.size>fileLimit)throw Error();
      const parsed=JSON.parse((await file.text()).replace(/^\uFEFF/,''));
      if(!host.open)return;
      if(cardsOnly&&parsed.type!==deckType){
        byId('deck-error').textContent='共有用のカードファイルを選んでください。自分のバックアップは設定の「読み込む」から移せます。';return;
      }
      reviewIncoming(normalizeIncoming(parsed,cardsOnly));
    }catch{
      const message='ほんやくんの JSON ファイル（10 MBまで）を選んでください。';
      if(error)error.textContent=message;else notify(message);
    }
  };
  picker.click();
}
on('deck-file',()=>loadFile(true));
on('import',()=>loadFile(false));
on('migrate-file',()=>loadFile(false));
on('legacy-read',()=>{
  try{
    const raw=byId('legacy-text').value.trim();
    if(raw.length>fileLimit)throw Error();
    byId('migrate-error').textContent='';
    reviewIncoming(normalizeIncoming(JSON.parse(raw)));
  }catch{byId('migrate-error').textContent='保存データ全体をコピーしてください。'}
});
const badLink='リンクを読み込めません。全文をコピーするか、カードのファイルを受け取ってください。';
on('deck-read',async()=>{
  try{
    const url=byId('deck-paste').value.trim();
    if(!url.startsWith(appURL+'#deck='))throw Error();
    const payload=await parseLink(url.slice((appURL+'#deck=').length));
    if(exchange.open)reviewIncoming(normalizeIncoming(payload,true));
  }catch{byId('deck-error').textContent=badLink;}
});
async function transferRoute(){
  const id=++routeId,hash=location.hash;
  if(hash==='#migrate'){
    history.replaceState(null,'','#cards');
    if(!onNetlify)openMigration();
    return;
  }
  if(!hash.startsWith('#deck='))return;
  history.replaceState(null,'','#cards');
  try{
    const payload=await parseLink(hash.slice(6));
    if(id===routeId&&!incoming.open)reviewIncoming(normalizeIncoming(payload,true));
  }catch{
    if(id===routeId){openDeck(true);byId('deck-error').textContent=badLink;}
  }
}
window.addEventListener('hashchange',transferRoute);
transferRoute();
