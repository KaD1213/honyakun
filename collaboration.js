"use strict";
// The shared groups service is the separately published "はなすカード" backend.
// Only cards explicitly entered here and nicknames are sent; personal history and cards remain local.
(()=>{
 const endpoint='https://hanasu-cards.kanadefortnite200912.chatgpt.site/api/groups';
 const key='honyakun.shared-memberships.v1',valid=/^[0-9a-f]{32}$/;
 const modal=byId('collab-dialog'),content=byId('collab-content');
 let memberships=[],member=null,room=null,flips=new Set(),poll=null,loading=false,writing=false,epoch=0,roomKey='',hold=null,panel=false;
 try{const saved=JSON.parse(localStorage.getItem(key));if(Array.isArray(saved))memberships=saved.filter(x=>valid.test(x?.id)&&valid.test(x?.session))}catch{}
 function storeMembership(x){memberships=[x,...memberships.filter(m=>m.id!==x.id)];try{localStorage.setItem(key,JSON.stringify(memberships))}catch{notify('参加情報を保存できませんでした。')}}
 async function request(path='',method='GET',values,session){
  const headers={};if(values)headers['Content-Type']='application/json';if(session)headers.Authorization='Bearer '+session;
  const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),8500);
  try{
   const response=await fetch(endpoint+path,{method,headers,body:values?JSON.stringify(values):undefined,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:abort.signal});
   const result=await response.json();
   if(!response.ok)throw Object.assign(new Error(result.error||'接続できませんでした'),{status:response.status});
   return result;
  }finally{clearTimeout(timer)}
 }
 function roomUrl(id){return 'https://kad1213.github.io/honyakun/#team='+id}
 function button(text,fn,cls='button',glyph){return glyph?control(cls,glyph,text,fn):(()=>{const b=node('button',cls,text);b.type='button';b.onclick=fn;return b})()}
 function textField(name,placeholder,max=48,value=''){const e=node('input','polished-select');e.name=name;e.placeholder=placeholder;e.maxLength=max;e.required=true;e.value=value;e.setAttribute('aria-label',placeholder);return e}
 function alertText(error){return error?.status?error.message:'通信できませんでした。オンライン接続を確認し、もう一度お試しください。'}
 function status(text){const target=byId('collab-status');if(target)target.textContent=text}
 function setPanel(value){panel=value;clearTimeout(poll);if(!value)schedule()}
 function titleRow(title){const row=node('div','team-title-row');row.append(button('グループ一覧',showLobby,'button team-back'),node('strong','',title));return row}
 function showLobby(){
  epoch++;member=null;room=null;roomKey='';flips.clear();clearTimeout(poll);panel=false;
  byId('collab-title').textContent='共同グループ';
  content.replaceChildren(node('p','team-note','招待リンクでつながって、友達と日英カードを共同で使えます。'));
  if(memberships.length){
   const list=node('div','team-lobby-list');
   for(const item of memberships){
    const b=button(item.name,()=>openRoom(item),'team-room-link','folder');b.append(node('small','',item.nickname),icon('chevron-right'));list.append(b);
   }
   content.append(list);
  }
  const actions=node('div','team-lobby-actions');actions.append(button('グループを作る',()=>showJoin(),'button primary','plus'),button('招待リンクで参加',()=>showJoin(''),'button','cards'));
  const note=node('p','team-note','招待リンクを知っている人が参加できます。学校の個人情報やパスワードをカードに入力しないでください。');
  content.append(actions,note);
 }
 function showJoin(id){
  const creating=id===undefined;epoch++;member=null;room=null;clearTimeout(poll);panel=true;
  const form=node('form','team-form');const nickname=textField('nickname','ニックネーム（例 K）',18);
  const name=creating?textField('groupName','グループ名',48):textField('groupId','招待リンクまたはグループID',220,id||'');
  if(!creating&&id&&valid.test(id))name.hidden=true;
  form.append(node('label','review-field',creating?'グループ名':'招待リンク'),name,node('label','review-field','ニックネーム'),nickname);
  if(name.hidden)form.firstElementChild.hidden=true;
  const error=node('p','form-message');error.setAttribute('role','status');
  const submit=node('button','button primary',creating?'作成する':'参加する');submit.type='submit';form.append(submit,error);
  content.replaceChildren(titleRow(creating?'グループを作る':'グループに参加'),form,node('p','team-note','ニックネームはグループのメンバーに表示されます。'));
  form.onsubmit=async e=>{
   e.preventDefault();if(writing)return;
   let groupId=name.value.trim();
   if(!creating){const match=groupId.match(/(?:team=|group=|#|\/)([0-9a-f]{32})(?:$|[&#/?])/);if(match)groupId=match[1];if(!valid.test(groupId)){error.textContent='有効な招待リンクを入力してください。';return}}
   const generation=epoch;writing=true;submit.disabled=true;error.textContent='接続中…';
   try{
    const result=await request(creating?'':'/'+groupId+'/join','POST',creating?{nickname:nickname.value.trim(),groupName:name.value.trim()}:{nickname:nickname.value.trim()});
    storeMembership(result);if(generation===epoch&&modal.open)openRoom(result)
   }catch(e){if(generation===epoch)error.textContent=alertText(e)}finally{writing=false;submit.disabled=false}
  };
  (name.hidden?nickname:name).focus();
 }
 async function openRoom(item){
  epoch++;member=item;room=null;roomKey='';flips.clear();panel=false;clearTimeout(poll);
  content.replaceChildren(titleRow(item.name),node('p','team-note','グループを読み込んでいます…'));
  await refresh(true)
 }
 function schedule(){clearTimeout(poll);if(modal.open&&member&&!panel)poll=setTimeout(()=>refresh(false),4000)}
 async function refresh(initial){
  if(!member||!modal.open||panel)return;
  if(loading||writing){schedule();return}
  const active=member,generation=epoch;loading=true;
  try{
   const result=await request('/'+active.id,'GET',null,active.session);
   if(generation!==epoch||panel||!modal.open)return;
   const signature=JSON.stringify(result);
   if(initial||signature!==roomKey){room=result;roomKey=signature;renderRoom()}
   status('同期済み');
  }catch(e){if(generation!==epoch)return;if(!room){content.replaceChildren(titleRow(active.name),node('p','team-note',alertText(e)),button('再試行',()=>refresh(true),'button primary'))}else status('接続が不安定です · 再確認中')}
  finally{loading=false;schedule()}
 }
 async function mutate(path,method,values){
  if(!member||writing)return false;
  const active=member,generation=epoch;writing=true;status('更新中…');
  try{
   const next=await request('/'+active.id+path,method,values,active.session);
   if(generation!==epoch||!modal.open)return false;
   room=next;roomKey=JSON.stringify(next);panel=false;renderRoom();status('同期済み');return true
  }catch(e){if(generation===epoch){notify(alertText(e));status('更新できませんでした')}return false}
  finally{writing=false;schedule()}
 }
 function avatar(name){const a=node('span','team-avatar',Array.from(name||'?').slice(0,2).join(''));return a}
 function renderRoom(){
  if(!room||!member)return;
  const header=titleRow(room.name);const info=node('div','team-room-info'),sync=node('span','team-sync','同期済み');sync.id='collab-status';
  const members=node('div','team-people');room.members.forEach(person=>{const chip=node('span','team-person');chip.append(avatar(person.name),node('span','',person.name+(person.id===room.memberId?'（自分）':'')));members.append(chip)});
  info.append(node('span','',room.members.length+'人のメンバー'),sync);
  const toolbar=node('div','team-toolbar');toolbar.append(button('招待リンク',async()=>{
   const url=roomUrl(member.id);
   try{await navigator.clipboard.writeText(url);notify('招待リンクをコピーしました')}catch{byId('copy-fallback-value').value=url;byId('copy-fallback').showModal();byId('copy-fallback-value').select()}
  },'button','share'),button('カードを作る',()=>editShared(),'button primary','plus'));
  content.replaceChildren(header,info,members,toolbar);
  const active=room.cards.filter(c=>!c.usedAt),done=room.cards.filter(c=>c.usedAt);
  const renderSet=(title,items)=>{
   const heading=node('h3','team-list-heading',title+' · '+items.length+'枚');content.append(heading);
   if(!items.length){content.append(node('p','team-empty',title==='使用前'?'次に使うフレーズを追加しましょう。':'使用済みのカードがここに移動します。'));return}
   const grid=node('div','team-cards');items.forEach(c=>grid.append(sharedCard(c)));content.append(grid)
  };
  renderSet('使用前',active);renderSet('使用済み',done)
 }
 function sharedCard(c){
  const card=node('article','team-card'+(c.usedAt?' is-used':''));
  const top=node('div','team-card-top'),author=room.members.find(x=>x.id===c.authorId);
  const assignee=room.members.find(x=>x.id===c.assigneeId);
  const who=node('span','team-author','作成：'+(author?.name||'メンバー'));
  const check=control('icon-button'+(c.usedAt?' learned':''),c.usedAt?'check':'circle',c.usedAt?'未使用に戻す':'使用済みにする',()=>mutate('/cards/'+c.id,'PATCH',{used:!c.usedAt}),true);
  top.append(who,check,control('icon-button','edit','カードを編集',()=>editShared(c),true));
  if(c.authorId===room.memberId)top.append(control('icon-button','trash','カードを削除',async()=>{if(await askDelete('共有カードを削除しますか？','グループ全員のカード一覧から削除されます。',c.japanese,c.english))mutate('/cards/'+c.id,'DELETE')},true));
  const face=node('button','team-face');face.type='button';const updateFace=()=>{face.replaceChildren(node('small','',flips.has(c.id)?'EN · 英語':'JA · 日本語'),node('strong','',flips.has(c.id)?c.english:c.japanese),node('span','team-flip-hint','タップで切替 · 長押しで担当者'))};updateFace();
  let longPressed=false,start=null;face.addEventListener('pointerdown',e=>{if(e.button!==0)return;longPressed=false;start=[e.clientX,e.clientY];hold=setTimeout(()=>{longPressed=true;assign(c)},550)});
  face.addEventListener('pointermove',e=>{if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])>9)clearTimeout(hold)});
  ['pointerup','pointercancel','pointerleave'].forEach(event=>face.addEventListener(event,()=>{clearTimeout(hold);start=null}));
  face.onclick=()=>{if(longPressed){longPressed=false;return}if(flips.has(c.id))flips.delete(c.id);else flips.add(c.id);updateFace();animate(face,[{opacity:.65},{opacity:1}],130)};
  face.oncontextmenu=e=>{e.preventDefault();clearTimeout(hold);assign(c)};
  const footer=node('div','team-card-footer');const assignButton=button(assignee?'担当：'+assignee.name:'担当者を決める',()=>assign(c),'button team-assignee');if(assignee)assignButton.prepend(avatar(assignee.name));
  const read=control('icon-button','volume','読み上げ',()=>speak(flips.has(c.id)?c.english:c.japanese,flips.has(c.id)?'en':'ja',read),true);footer.append(assignButton,read);card.append(top,face,footer);return card
 }
 function assign(c){
  if(!room||writing)return;setPanel(true);
  const list=node('div','team-assign-list');list.append(button('担当なし',()=>mutate('/cards/'+c.id,'PATCH',{assigneeId:null}),'button'));
  room.members.forEach(person=>{const b=button(person.name,()=>mutate('/cards/'+c.id,'PATCH',{assigneeId:person.id}),'button team-assignee');b.prepend(avatar(person.name));if(c.assigneeId===person.id)b.append(icon('check'));list.append(b)});
  content.replaceChildren(titleRow('担当者を選ぶ'),node('p','team-note',c.japanese),list,button('戻る',()=>{setPanel(false);renderRoom()},'button secondary'))
 }
 function editShared(c){
  if(!room||writing)return;setPanel(true);
  const form=node('form','team-form'),ja=node('textarea','polished-select'),en=node('textarea','polished-select');
  for(const [f,label,value] of [[ja,'日本語',c?.japanese],[en,'英語',c?.english]]){f.required=true;f.maxLength=800;f.rows=3;f.placeholder=label+'を入力';f.setAttribute('aria-label',label);f.value=value||''}
  const translated=node('p','team-note','');
  let revision=0,timer=null,controller=null,manual=!!c,composing=false;
  const abort=()=>{revision++;clearTimeout(timer);controller?.abort();controller=null};
  const auto=button('再翻訳',()=>queue(true),'button','languages');
  const queue=force=>{
   abort();if(!ja.value.trim()){translated.textContent='';if(!manual)en.value='';return}if(composing||manual&&!force)return;
   const version=revision,original=ja.value.trim();translated.textContent='翻訳中…';
   timer=setTimeout(async()=>{
    controller=new AbortController();
    try{
     const text=await requestTranslation(original,'ja','en',controller);
     if(version===revision&&form.isConnected){en.value=text.translation;manual=false;translated.textContent='訳文を編集できます'}
    }catch{if(version===revision&&form.isConnected)translated.textContent='翻訳できませんでした。英語を直接入力できます。'}
   },180)
  };
  ja.oncompositionstart=()=>{composing=true;abort()};
  ja.oncompositionend=()=>{composing=false;queue(false)};
  ja.oninput=e=>{if(!e.isComposing)queue(false)};
  en.oninput=()=>{abort();manual=true;translated.textContent='手入力した訳文を優先します'};
  const picker=node('select','polished-select');picker.setAttribute('aria-label','保存カードから追加');picker.append(new Option('保存カードから選ぶ（任意）',''));
  const personal=data.cards.filter(x=>((x.from==='ja'&&x.to==='en')||(x.from==='en'&&x.to==='ja'))&&x.original.length<=800&&x.translation.length<=800);
  personal.forEach((item,index)=>picker.append(new Option((item.from==='ja'?item.original:item.translation).slice(0,65),String(index))));
  picker.onchange=()=>{if(!picker.value)return;abort();const item=personal[Number(picker.value)];if(item){ja.value=item.from==='ja'?item.original:item.translation;en.value=item.from==='en'?item.original:item.translation;manual=true;translated.textContent='保存カードを読み込みました'}};
  if(!c&&personal.length)form.append(picker);
  const actions=node('div','dialog-footer'),submit=node('button','button primary','保存する');submit.type='submit';
  actions.append(button('キャンセル',()=>{abort();setPanel(false);renderRoom()},'button secondary'),submit);
  form.append(node('label','review-field','日本語'),ja,auto,translated,node('label','review-field','英語'),en,actions);
  form.onsubmit=async e=>{e.preventDefault();if(!ja.value.trim()||!en.value.trim()||translated.textContent==='翻訳中…'){notify('翻訳の完了を待つか、訳文を入力してください');return}abort();submit.disabled=true;await mutate(c?'/cards/'+c.id:'/cards',c?'PATCH':'POST',{japanese:ja.value.trim(),english:en.value.trim()});submit.disabled=false};
  content.replaceChildren(titleRow(c?'カードを編集':'共有カードを作る'),form);ja.focus()
 }
 function open(id){
  if(!modal.open)modal.showModal();
  if(id){const saved=memberships.find(m=>m.id===id);if(saved)openRoom(saved);else showJoin(id)}else showLobby()
 }
 byId('collab-open').onclick=()=>open();
 modal.addEventListener('close',()=>{epoch++;clearTimeout(poll);member=null;room=null;panel=false});
 const route=()=>{const match=location.hash.match(/^#team=([0-9a-f]{32})$/);if(match){history.replaceState(null,'','#cards');showPage();open(match[1])}};
 window.addEventListener('hashchange',route);route();
})();
