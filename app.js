"use strict";

const paths = {
  folder:'<path d="M3 7V5a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 9h18"/>',
  select:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="m7 12 3 3 7-7"/>',
  share:'<path d="M12 15V2m-5 5 5-5 5 5M6 10H4v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V10h-2"/>',
  pause:'<path d="M9 6v12M15 6v12" stroke-width="3"/>',
  circle:'<circle cx="12" cy="12" r="8.5"/>',
  moon: '<path d="M21 13A9 9 0 1 1 11 3a7.5 7.5 0 0 0 10 10Z"/>',
  sun: '<path d="M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  settings: '<path d="M9.6 4.3 10.3 2h3.4l.7 2.3 2 .9 2.3-1.1 2.4 2.5-1.2 2.2.8 2 2.1.6v3l-2.4.6-.8 1.8 1 2.1-2.4 2.1-2-1-2 .7-.6 2h-3.4l-.7-2-1.9-.8-2.2.9-2.3-2.3 1.1-2.3-.8-1.8-2.2-.7v-3.2l2.3-.8.8-1.9-.9-2 2.4-2.3 2.1 1.1Z M15.6 12.3a3.6 3.6 0 1 0-7.2 0 3.6 3.6 0 1 0 7.2 0Z"/>',
  globe: '<path d="M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-5.7 5-5.7 15 0 20 5.7-5 5.7-15 0-20Z"/>',
  paste: '<path d="M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M9 3h6v4H9zm-1 9h8m-8 4h5"/>',
  expand: '<path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"/>',
  mic: '<path d="M9 5a3 3 0 1 1 6 0v6a3 3 0 1 1-6 0ZM5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-4 0h8"/>',
  book: '<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2Zm0 0v15"/>',
  bookmark: '<path d="M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4.5L5 21Z"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M3 16v4h18v-4"/>',
  upload: '<path d="M12 15V3M7 8l5-5 5 5M3 16v4h18v-4"/>',
  edit: '<path d="m15 5 4 4M3 21l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L4 16Z"/>',
  clip: '<path d="M8.5 12.5l6.8-6.8a3.2 3.2 0 0 1 4.5 4.5l-8.5 8.5a5 5 0 0 1-7.1-7.1l8.1-8.1M8 13l6.5-6.5" />',
  languages: '<path d="M2 5h13M8 2v3m5 0c-1 5-4.5 9-9 11m1-8c1 3 3 6 6 8m1 5 4.5-10L21 21m-7.4-3.5h5.8"/>',
  history: '<path d="M3.1 12a9 9 0 1 1 2.7 6.4M3 5v7h7m2-5v5l3 2"/>',
  cards: '<rect x="6" y="7" width="14" height="13" rx="2"/><path d="M3 16V6a2 2 0 0 1 2-2h11M10 12h6m-6 4h4"/>',
  device: '<rect x="8" y="3" width="8" height="18" rx="2"/><path d="M11 17h2"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  "chevron-right": '<path d="m9 6 6 6-6 6"/>',
  swap: '<path d="M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4"/>',
  arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
  text: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  volume: '<path d="M3 10v4h4l5 4V6l-5 4H3Zm13-1a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
  sparkle: '<path d="m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2Z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 4H6a2 2 0 0 0-2 2v10"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.3 15.3 4.2 4.2"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/>',
  flip: '<path d="M20 7v5h-5M4 17v-5h5M5 9a7.5 7.5 0 0 1 12-3l3 3M4 15l3 3a7.5 7.5 0 0 0 12-3"/>'
};
const languages = {
  ja: "日本語", en: "英語", ko: "韓国語", "zh-CN": "中国語（簡体字）", "zh-TW": "中国語（繁体字）",
  es: "スペイン語", fr: "フランス語", de: "ドイツ語", it: "イタリア語", pt: "ポルトガル語",
  ru: "ロシア語", vi: "ベトナム語", th: "タイ語", id: "インドネシア語", ms: "マレー語",
  tl: "フィリピン語", hi: "ヒンディー語", ar: "アラビア語", nl: "オランダ語",
  pl: "ポーランド語", tr: "トルコ語", uk: "ウクライナ語", sv: "スウェーデン語",
  cs: "チェコ語", el: "ギリシャ語", he: "ヘブライ語", ro: "ルーマニア語", da: "デンマーク語",
  fi: "フィンランド語", no: "ノルウェー語", hu: "ハンガリー語", fa: "ペルシャ語"
};
const displayNames = new Intl.DisplayNames(["ja"], { type: "language" });
const dateFormat = new Intl.DateTimeFormat("ja-JP", { dateStyle: "medium", timeStyle: "short" });
const numberFormat = new Intl.NumberFormat("ja-JP");
const limit = 3000;
const onNetlify=location.hostname==='capable-narwhal-9f277a.netlify.app';
const storageKey = onNetlify?'kotoba-clip-v1':'honyakun.pages.v1';
const byId = (id) => document.getElementById(id);
const input = byId("source-text");
const source = byId("source-language");
const target = byId("target-language");
const output = byId("output-text");
const outputPanel = byId("output-panel");
const detectedLanguage = byId("detected-language");
const characterCount = byId("character-count");
const clearText = byId("clear-text");
const speakSource = byId("speak-source");
const speakOutput = byId("speak-output");
const copyOutput = byId("copy-output");
const saveOutput = byId("save-output");
const swap = byId("swap");
const message = byId("form-message");
const dialog = byId("card-dialog");
const flipped = new Set();
const translationCache = new Map();
const textEncoder = new TextEncoder();
const autoDelay = 145;
const optKey = 'honyakun.pages.prefs.v2';
let prefs = {context:'standard',remember:true, pair:true, rate:'1', dark:false, from:'auto', to:'en'};
try { Object.assign(prefs,JSON.parse(localStorage.getItem(optKey))); } catch {}
function savePrefs(){try{localStorage.setItem(optKey,JSON.stringify(prefs))}catch{notify('設定を保存できませんでした')}}
let overrideDirection = false, editing = null, revision = 0;
const on=(id,fn)=>byId(id).addEventListener('click',fn);


const timeout = 9500;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
function animate(el,frames,ms=270,easing='cubic-bezier(.2,.8,.25,1)'){
  if(!el || !el.animate || !el.getAnimations || motion.matches) return;
  el.getAnimations().filter(a=>a.id==='pulse').forEach(a=>a.cancel());
  el.animate(frames,{id:'pulse',duration:Math.min(ms,180),easing});
}
function pop(el){
  animate(el,[{transform:'scale(.93)'},{transform:'scale(1.045)',offset:.48},{transform:'scale(1)'}],360);
}
function enter(el){
  animate(el,[{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],240);
}
let data = readData();
let result = null;
let previousResult = null;
let currentRequest = null;
let translateTimer = null;
let pendingHistory = null;
let historyTimer = null;
let composing = false;
let inputFrame = null;
let translationError = "";
let lastEditAt = 0;
let toastTimer;

function node(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content !== undefined) element.textContent = content;
  return element;
}

function setIcon(element, name) {
  element.dataset.icon = name;
  element.setAttribute("aria-hidden", "true");
  element.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" focusable="false">' + paths[name] + "</svg>";
  return element;
}

function icon(name, className) {
  return setIcon(node("span", className), name);
}

function control(className, glyph, label, action, iconOnly = false) {
  const button = node("button", className);
  button.type = "button";
  button.append(icon(glyph));
  if (iconOnly) {
    button.title = label;
    button.setAttribute("aria-label", label);
  } else {
    button.append(node("span", "", label));
  }
  button.addEventListener("click", action);
  return button;
}

function readData() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    return {
      groups: Array.isArray(stored?.groups) ? stored.groups : [],
      history: Array.isArray(stored?.history) ? stored.history : [],
      cards: Array.isArray(stored?.cards) ? stored.cards : []
    };
  } catch {
    return { history: [], cards: [], groups: [] };
  }
}

function updateData(change) {
  const updated = change(readData());
  try {
    localStorage.setItem(storageKey, JSON.stringify(updated));
  } catch {
    notify("このブラウザに保存できませんでした。空き容量や保存設定を確認してください。");
    return false;
  }
  data = updated;
  renderCollections();
  if(byId('translate-page').hidden)updateSaveButton();
  return true;
}

function notify(text) {
  const toast = byId("toast");
  (document.querySelector('dialog[open]') || document.body).append(toast);
  toast.hidden = false;
  animate(toast,[{opacity:0,translate:"0 8px"},{opacity:1,translate:"0 0"}]);
  toast.textContent = text;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; document.body.append(toast); }, 3800);
}

function canonicalLanguage(code) {
  if (!code) return "";
  if (/^zh-(tw|hk|hant)$/i.test(code)) return "zh-TW";
  if (/^zh(-cn|-hans)?$/i.test(code)) return "zh-CN";
  if (code === "iw") return "he";
  if (code === "fil") return "tl";
  if (code === "nb") return "no";
  return code;
}

function languageName(code) {
  if (!code || code === "auto") return "自動検出";
  if (languages[code]) return languages[code];
  try { return displayNames.of(code); } catch { return code; }
}

function fillLanguages(select, allowAuto, selected) {
  if (allowAuto) select.add(new Option("自動検出", "auto"));
  Object.entries(languages).forEach(([code, name]) => select.add(new Option(name, code)));
  select.value = selected;
}

function setLanguage(select, value) {
  if (value && !Array.from(select.options).some((option) => option.value === value)) {
    select.add(new Option(languageName(value), value));
  }
  if (value) select.value = value;
}

function countCharacters(value) {
  let size = 0;
  for (const character of value) size++;
  return size;
}

function sameCard(first, second) {
  return first && second && first.original === second.original && first.translation === second.translation
    && first.from === second.from && first.to === second.to;
}

function hasCard(entry) {
  if(!entry)return false;
  return data.cards.some((card) => sameCard(card, entry));
}

function addCard(entry) {
  if (hasCard(entry)) return true;
  const card = { ...entry, id: newId(), at: Date.now() };
  const success = updateData((previous) => ({
    ...previous, cards: previous.cards.some((item) => sameCard(item, card)) ? previous.cards : [card, ...previous.cards]
  }));
  if (success) {
    notify("カードに保存しました");
    pop(document.querySelector('[data-page="cards"] [data-icon]'));
    if(sameCard(result,entry))pop(saveOutput);
  }
  return success;
}

function newId() {
  return globalThis.crypto?.randomUUID?.() || Date.now() + "-" + Math.random().toString(36).slice(2);
}

function updateSaveButton() {
  const saved = hasCard(result);
  saveOutput.disabled = !result || saved;
  const glyph = saved ? "check" : "plus";
  saveOutput.title = saved ? '保存済み' : 'カードに追加';
  saveOutput.setAttribute('aria-label',saveOutput.title);
  if (saveOutput.firstElementChild.dataset.icon === glyph) return;
  saveOutput.classList.toggle("is-saved", saved);
  setIcon(saveOutput.firstElementChild, glyph);
  saveOutput.lastElementChild.textContent = saved ? "保存済み" : "カードに追加";
}

function updateInputControls() {
  const value = input.value;
  const count = numberFormat.format(countCharacters(value)) + " / 3,000";
  if (characterCount.textContent !== count) characterCount.textContent = count;
  clearText.hidden = !value;
  speakSource.disabled = !value.trim() || !("speechSynthesis" in window);
}

function labels(){
  for(const [id,code] of [['source-name',source.value],['target-name',target.value]]){
    const name=languageName(code);
    const el=byId(id);
    if(el.textContent===name)continue;
    el.textContent=name;
    const badge=el.previousElementSibling;
    badge.replaceChildren();
    if(code==='auto') badge.append(icon('globe'));
    else badge.textContent=code.split('-')[0].toUpperCase();
    badge.dataset.code=code;
    enter(el);
  }
}
function updateTranslation(){
  const pending=!!(currentRequest || translateTimer || composing);
  speakOutput.disabled=!result || !window.speechSynthesis;
  copyOutput.disabled=byId('expand').disabled=!result;
  swap.disabled=composing;
  outputPanel.setAttribute('aria-busy',String(!!currentRequest));
  const visible=result || (pending ? previousResult : null);
  outputPanel.classList.toggle('empty',!visible && !translationError && !input.value.trim());
  output.classList.toggle('is-placeholder', !visible);
  const next=visible?.translation || (translationError?'翻訳できませんでした':'翻訳結果');
  if(output.textContent!==next){output.textContent=next;output.scrollTop=0}
  output.lang=visible?.to || 'ja';
  output.style.opacity=!result && visible?'.52':'1';
  message.textContent=translationError;
  byId('retry').hidden=!translationError;
  byId('retranslate').hidden=!result || result.engine==='google' || !result.id || result.preset===true;
  detectedLanguage.textContent=currentRequest ? '翻訳中…' : result?.sourceChoice==='auto' && result.from ? languageName(result.from)+'を検出' : '';
  outputPanel.classList.toggle('loading',!!currentRequest && !visible);
  if(result && output.dataset.last!==result.id){
    output.dataset.last=result.id;
    animate(output,[{opacity:.55,transform:'translateY(3px)'},{opacity:1,transform:'none'}],175);
  }
  labels();updateSaveButton();
}
function scheduleInputUpdate() {
  if (inputFrame !== null) return;
  inputFrame = requestAnimationFrame(() => {
    inputFrame = null;
    if (composing) return;
    updateInputControls();
    updateTranslation();
  });
}

function cancelTranslation() {
  revision++;
  clearTimeout(translateTimer);
  translateTimer = null;
  currentRequest?.abort();
  currentRequest = null;
  clearTimeout(historyTimer);
  pendingHistory = null;
}

function invalidateTranslation() {
  cancelTranslation();
  previousResult = input.value ? result || previousResult : null;
  result = null;
  translationError = "";
}

function queueTranslation(delay=autoDelay){
  invalidateTranslation();
  lastEditAt=Date.now();
  const version=revision;
  if(!input.value){
    overrideDirection=false;
    if(source.value==='auto' && prefs.pair && ['ja','en'].includes(target.value) && ['ja','en'].includes(prefs.to))target.value=prefs.to;
  }
  if(input.value && !composing){
    translateTimer=setTimeout(()=>{
      if(composing||version!==revision)return;
      translateTimer=null;
      const original=input.value.trim();
      if(original && countCharacters(original)<=limit){
        // Only infer an output direction while the user has left the source automatic.
        if(source.value==='auto' && prefs.pair && !overrideDirection && ['ja','en'].includes(target.value)){
          const guess=guessSource(original,'en');
          target.value=guess==='ja'?'en':guess==='en' && /[a-z]/i.test(original)?'ja':prefs.to;
          if(!['ja','en'].includes(target.value))target.value='en';
        }
        translate(original,source.value,target.value); return;
      }
      if(original)translationError='原文は3,000文字以内で入力してください。';
      previousResult=null;
      updateTranslation();
    },delay);
  }
  scheduleInputUpdate();
}
function updateLanguage(changed){
  flushHistory();
  if(source.value===target.value){
    if(changed===source)target.value=source.value==='en'?'ja':'en';
    else source.value='auto';
  }
  overrideDirection=changed===target;
  prefs.from=source.value;prefs.to=target.value;savePrefs();
  previousResult=result=null;
  labels();queueTranslation(0);
}
function splitText(value, byteLimit) {
  const chunks = [];
  let rest = value;
  while (rest.length) {
    let end = 0;
    let bytes = 0;
    let boundary = 0, sentence = 0;
    for (const character of rest) {
      const length = textEncoder.encode(character).length;
      if (bytes + length > byteLimit) break;
      bytes += length;
      end += character.length;
      if (/[\s。！？.!?]/u.test(character)) boundary = end;
      if (/[。！？.!?\n]/u.test(character)) sentence = end;
    }
    const cut = end === rest.length ? end : sentence > end*.45 ? sentence : boundary > end/2 ? boundary : end;
    const part = rest.slice(0, cut);
    const leading = part.match(/^\s*/u)[0];
    const trailing = part.slice(leading.length).match(/\s*$/u)[0];
    chunks.push({ leading, trailing, text: part.trim() });
    rest = rest.slice(cut);
  }
  return chunks;
}

async function googleTranslate(text, sourceLanguage, targetLanguage, signal) {
  const chunks = splitText(text, 1730);
  let detected = "";
  const results = [];
  for (const chunk of chunks) {
    if (!chunk.text) {
      results.push(chunk.leading + chunk.trailing);
      continue;
    }
    const parameters = new URLSearchParams({
      client: "gtx", sl: detected || sourceLanguage, tl: targetLanguage, dt: "t", q: chunk.text
    });
    const payload = await fetchTranslation("https://translate.googleapis.com/translate_a/single?" + parameters, signal);
    const segments = payload?.[0];
    const translation = Array.isArray(segments) ? segments.map((segment) => segment?.[0] || "").join("") : "";
    if (!translation.trim()) throw new Error("Empty translation");
    if (!detected && sourceLanguage === "auto") detected = canonicalLanguage(payload[2]);
    const needSpace = results.length && !chunk.leading && !/\s$/.test(results[results.length-1]) && !/^(ja|zh|th|ko)/.test(targetLanguage);
    results.push((needSpace?' ':'')+chunk.leading + translation.trim() + chunk.trailing);
  }
  return { translation: results.join(""), from: detected || (sourceLanguage === "auto" ? "" : sourceLanguage) };
}

async function fetchTranslation(url, signal) {
  const response = await fetch(url, { signal, credentials: "omit", referrerPolicy: "no-referrer" });
  if (!response.ok) throw new Error("Translation HTTP " + response.status);
  return response.json();
}

const scriptClues = [
  ["ja", /[\p{Script=Hiragana}\p{Script=Katakana}]/u], ["ko", /\p{Script=Hangul}/u],
  ["th", /\p{Script=Thai}/u], ["hi", /\p{Script=Devanagari}/u], ["el", /\p{Script=Greek}/u],
  ["he", /\p{Script=Hebrew}/u], ["fa", /[پچژگ]/u], ["ar", /\p{Script=Arabic}/u],
  ["uk", /[іїєґ]/iu], ["ru", /\p{Script=Cyrillic}/u]
];
const latinClues = [
  ["vi", /[ăơưđạảấầẩẫậắằẳẵặẹẻẽếềểễệỏốồổỗộớờởỡợứừửữự]/iu],
  ["tr", /[ğış]|(?<!\p{L})(?:merhaba|teşekkürler)(?!\p{L})/iu],
  ["fr", /\b(?:bonjour|bonsoir|merci|salut|avec|comment|vous|suis)\b/iu],
  ["es", /[¿¡ñ]|\b(?:hola|gracias|estoy|buenos|muchas|puedes)\b/iu],
  ["de", /ß|\b(?:hallo|danke|tschüss|und|ich|wie|guten)\b/iu],
  ["it", /\b(?:ciao|grazie|buongiorno|arrivederci|sono)\b/iu],
  ["pt", /[ãõ]|\b(?:olá|obrigad[oa]|português|bom)\b/iu],
  ["id", /\b(?:terima kasih|selamat|apa kabar|saya)\b/iu],
  ["tl", /\b(?:kumusta|salamat|magandang)\b/iu],
  ["nl", /\b(?:bedankt|goedemorgen|jullie)\b/iu]
];

function guessSource(text, to) {
  const script = scriptClues.find(([, clue]) => clue.test(text));
  if (script) return script[0];
  if (/\p{Script=Han}/u.test(text)) {
    if (to === "ja" || /[这们译语谢欢见]/u.test(text)) return "zh-CN";
    if (/[這們譯語謝歡見]/u.test(text)) return "zh-TW";
    return navigator.language.startsWith("zh") ? "zh-CN" : "ja";
  }
  return latinClues.find(([, clue]) => clue.test(text))?.[0] || "en";
}

async function requestTranslation(original, from, to, controller) {
  const deadline = setTimeout(()=>controller.abort(),timeout);
  try {
    const translated = await googleTranslate(original,from,to,controller.signal);
    return {...translated,translation:adaptTranslation(original,translated.translation,translated.from||from,to,prefs.context),engine:'google'};
  } finally {
    clearTimeout(deadline);
  }
}

function flushHistory() {
  clearTimeout(historyTimer);
  const entry = pendingHistory;
  pendingHistory = null;
  if (!prefs.remember || !entry || sameCard(data.history[0], entry)) return;
  updateData((previous) => ({
    ...previous,
    history: sameCard(previous.history[0], entry) ? previous.history : [entry, ...previous.history.filter(item=>!sameCard(item,entry))]
  }));
}

function acceptTranslation(translated, original, sourceChoice, to) {
  result = { ...translated, context:prefs.context, original, sourceChoice, to, id: newId(), at: Date.now() };
  previousResult = null;
  pendingHistory = result;
  historyTimer = setTimeout(flushHistory, Math.max(0, 850 - (Date.now() - lastEditAt)));
}

async function translate(original, sourceChoice, to) {
  const context=prefs.context;
  const key = JSON.stringify([original, sourceChoice, to, context]);
  // Old history and imported cards are for viewing only. Only verified Google results can skip a request.
  const stored = data.history.find(v=>v.engine==='google' && (v.context||'standard')===context && v.original===original && v.to===to &&
    (v.sourceChoice===sourceChoice || v.from===sourceChoice));
  const cached = translationCache.get(key) || (stored && {translation:stored.translation,from:stored.from,engine:'google'});

  if (cached) {
    acceptTranslation(cached, original, sourceChoice, to);
    updateTranslation();
    return;
  }
  const version=revision;
  const request = new AbortController();
  currentRequest = request;
  updateTranslation();
  try {
    const translated = await requestTranslation(original, sourceChoice, to, request);
    if (currentRequest !== request || version!==revision || composing || input.value.trim()!==original) return;
    translationCache.set(key, translated);
    if (translationCache.size > 60) translationCache.delete(translationCache.keys().next().value);
    acceptTranslation(translated, original, sourceChoice, to);
  } catch {
    if (currentRequest === request) {
      previousResult = null;
      translationError=navigator.onLine?'接続できませんでした。言語を指定するか、もう一度お試しください。':'オフラインです。接続後に再試行します。';
    }
  } finally {
    if (currentRequest === request) {
      currentRequest = null;
      updateTranslation();
    }
  }
}

function swapLanguages() {
  const oldSource = source.value === "auto" ? (result?.from && result.from!==target.value ? result.from : (target.value==="ja"?"en":"ja")) : source.value;
  if (!oldSource || composing) return;
  const previous = result;
  animate(swap.firstElementChild,[{transform:'rotate(0)'},{transform:'rotate(180deg)'}],380);
  if(previous?.translation.length>limit){notify('3,000文字を超える訳文は入れ替えできません');return}
  flushHistory();
  setLanguage(source, target.value);
  setLanguage(target, oldSource);
  if (previous) input.value = previous.translation;
  previousResult=result=null;overrideDirection=true;
  prefs.from=source.value;prefs.to=target.value;savePrefs();labels();
  queueTranslation(0);
  input.focus();
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    pop(copyOutput);
    notify("訳文をコピーしました");
  } catch {
    notify("コピーできませんでした。訳文を選択してコピーしてください。");
  }
}

function speak(text, language, trigger) {
  if (!text || !("speechSynthesis" in window)) return;
  if(speak.active){
    const last=speak.active.text;
    speak.reset();
    speechSynthesis.cancel();
    if(last===text)return;
  }
  const speech = new SpeechSynthesisUtterance(text);
  const button=trigger || document.activeElement;
  const symbol=button?.querySelector('[data-icon=volume]');
  speak.active=speech;
  const reset=()=>{
    if(speak.active!==speech)return;
    speak.active=null;
    if(symbol){setIcon(symbol,'volume');button.classList.remove('playing')}
  };
  speak.reset=reset;
  if(symbol){setIcon(symbol,'pause');button.classList.add('playing')}
  speech.onend=reset;
  if (language && language !== "auto") speech.lang = language;
  speech.rate=Number(prefs.rate)||1;
  if (language==='auto') speech.lang=guessSource(text,target.value);
  speech.onerror = ({ error }) => {
    reset();
    if (error !== "canceled" && error !== "interrupted") notify("読み上げを利用できませんでした。");
  };
  try{speechSynthesis.speak(speech)}catch{reset();notify("読み上げを利用できませんでした。")}
}

function openEntry(entry) {
  flushHistory();
  cancelTranslation();
  previousResult = null;
  translationError = "";
  setLanguage(source, entry.sourceChoice || entry.from || "auto");
  setLanguage(target, entry.to);
  input.value = entry.original;
  result = entry;overrideDirection=false;
  prefs.context=entry.context||'standard';byId('translation-context').value=prefs.context;
  input.scrollTop=0;
  updateInputControls();
  updateTranslation();
  location.hash = "translate";
  window.scrollTo({top:0,behavior:"instant"});
}

function pairTag(entry) {
  const pair = node("span", "pair");
  pair.append(node("span", "", languageName(entry.from)), icon("arrow"), node("span", "", languageName(entry.to)));
  return pair;
}

function showPage() {
  const route = location.hash.slice(1);
  const requested = route.startsWith('deck=') || route==='migrate'?'cards':route;
  const page = ["translate", "history", "cards"].includes(requested) ? requested : "translate";
  document.querySelectorAll(".page").forEach((section) => { section.hidden = section.id !== page + "-page"; });
  document.querySelectorAll("[data-page]").forEach((link) => {
    if (link.dataset.page === page) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  resetSelection();
  renderCollections();
  const targetPage=byId(page+'-page');
  if(showPage.last && showPage.last!==page)animate(targetPage,[{opacity:.86,transform:'translateY(2px)'},{opacity:1,transform:'none'}],125);
  showPage.last=page;
  document.querySelector('nav').style.setProperty('--pos', ['translate','history','cards'].indexOf(page));
  if(page==='translate')requestAnimationFrame(updatePager);
}

function findEntries(entries, query) {
  const term = query.trim().normalize("NFKC").toLocaleLowerCase();
  if (!term) return entries;
  return entries.filter((entry) => [entry.original, entry.translation, languageName(entry.from), languageName(entry.to)]
    .some((value) => value.normalize("NFKC").toLocaleLowerCase().includes(term)));
}

function summaryRow(entry, handleClick) {
  const button = node("button", "preview-row");
  button.type = "button";
  const texts = node("span", "preview-text");
  texts.append(node("span", "", entry.original), node("span", "", entry.translation));
  Array.from(texts.children).forEach((element) => { element.dir = "auto"; });
  button.append(texts, icon("chevron-right"));
  button.addEventListener("click", handleClick);
  return button;
}

function renderOverview() {
  const recent = byId("recent-history");
  recent.replaceChildren();
  if (!data.history.length) recent.append(node("p", "summary-empty", "翻訳すると、ここに履歴が表示されます。"));
  else data.history.slice(0, 3).forEach((entry) => recent.append(summaryRow(entry, () => openEntry(entry))));

  if(!byId('phrases').childElementCount)renderPhrases();
  else syncBookmarks();
}
function emptyState(glyph, title, detail, linkText) {
  const empty = node("div", "empty-state");
  empty.append(icon(glyph, "tile-icon lavender"), node("h2", "", title), node("p", "", detail));
  if (linkText) {
    const link = node("a", "button secondary", linkText);
    link.href = "#translate";
    empty.append(link);
  }
  return empty;
}

async function deleteEntry(list, entry) {
  const label = list === "cards" ? "このカード" : "この履歴";
  if (!await askDelete(label + "を削除しますか？", list==="cards"?"このカードと学習記録が削除されます。":"この翻訳履歴だけが削除されます。保存カードは残ります。",entry.original,entry.translation)) return;
  const success = updateData((previous) => ({
    ...previous, [list]: previous[list].filter(({ id }) => id !== entry.id)
  }));
  if (success) {
    flipped.delete(entry.id);
    notify(label + "を削除しました");
  }
}

function historyRow(entry) {
  const row = node("article", "entry");
  const head = node("div", "entry-head");
  const metadata = node("div", "entry-meta");
  const date = node("time", "", dateFormat.format(entry.at));
  date.dateTime = new Date(entry.at).toISOString();
  metadata.append(pairTag(entry), date);
  const actions = node("div", "entry-actions");
  const saved = hasCard(entry);
  const add = control("add-button" + (saved ? " is-saved" : ""), saved ? "check" : "plus",
    saved ? "保存済み" : "カードに追加", () => openSaveDestination(entry));
  add.disabled = saved;
  actions.append(add, control("icon-button", "trash", "履歴を削除", () => deleteEntry("history", entry), true));
  head.append(metadata, actions);
  const texts = node("button", "entry-text");
  texts.type = "button";
  texts.title = "翻訳画面で開く";
  texts.append(node("span", "", entry.original), node("span", "", entry.translation));
  Array.from(texts.children).forEach((element) => { element.dir = "auto"; });
  texts.addEventListener("click", () => openEntry(entry));
  row.append(head, texts);
  return row;
}

function paged(list,items,render){
  list.replaceChildren();
  let position=0;
  function append(){
    const rows=items.slice(position,position+36).map(render);
    position+=rows.length;
    list.append(...rows);
    if(position<items.length){
      const more=node('button','button more','さらに表示（残り'+(items.length-position)+'件）');
      more.onclick=()=>{more.remove();append()};
      list.append(more);
    }
  }
  append();
}
function renderHistory() {
  const list = byId("history-list");
  const matching = findEntries(data.history, byId("history-search").value);
  if (matching.length) paged(list,matching,historyRow);
  else if (data.history.length) list.replaceChildren(emptyState("search", "一致する履歴がありません", "別の言葉で検索してください。"));
  else list.replaceChildren(emptyState("history", "翻訳履歴はまだありません", "翻訳が完了すると、自動でここに保存されます。", "翻訳する"));
}

function studyCard(entry) {
  const card = node("article", "study-card");
  card.id = "card-" + entry.id;
  const head = node("div", "study-head");
  const language = node("span", "study-language");
  head.append(language, control("icon-button", "trash", "カードを削除", () => deleteEntry("cards", entry), true));
  const mark=control('icon-button'+(entry.learned?' learned':''),entry.learned?'check':'circle',entry.learned?'未習得に戻す':'覚えた',()=>setLearned(entry,!entry.learned),true);
  mark.setAttribute('aria-pressed',String(!!entry.learned));
  head.insertBefore(mark,head.lastElementChild);
  head.insertBefore(control('icon-button','edit','カードを編集',()=>editCard(entry),true),head.lastElementChild);
  if(entry.learned)language.classList.add('mastered');
  const face = node("button", "study-face");
  face.type = "button";
  const visibleText = node("span");
  visibleText.dir = "auto";
  face.append(visibleText);
  const footer = node("div", "study-footer");
  const flip = control("flip-button", "flip", "訳文を見る", toggleFace);
  const audio = control("icon-button", "volume", "表示中の言葉を読み上げ", () => {
    const isBack = flipped.has(entry.id);
    speak(isBack ? entry.translation : entry.original, isBack ? entry.to : entry.from,audio);
  }, true);
  audio.disabled = !("speechSynthesis" in window);
  const group=groupById(entry.groupId);
  const destination=groupButton(group||{id:'',name:'未分類'},()=>chooseDestination([entry.id]));
  destination.setAttribute('aria-label','グループを変更　'+(group?.name||'未分類'));
  footer.append(flip,destination,audio);
  card.append(head, face, footer);
  face.addEventListener("click", toggleFace);
  renderFace();
  if(selecting)selectableCard(card,entry);
  return card;

  function toggleFace() {
    if (flipped.has(entry.id)) flipped.delete(entry.id);
    else flipped.add(entry.id);
    renderFace();
    animate(visibleText,[{transform:'perspective(480px) rotateX(-70deg)',opacity:.12},{transform:'perspective(480px) rotateX(0deg)',opacity:1}],300);
    animate(card,[{scale:'0.977'},{scale:'1'}],300);
  }

  function renderFace() {
    const isBack = flipped.has(entry.id);
    const code = isBack ? entry.to : entry.from;
    card.classList.toggle("is-flipped", isBack);
    language.textContent = (isBack ? "訳文" : "原文") + " / " + languageName(code);
    visibleText.textContent = isBack ? entry.translation : entry.original;
    visibleText.lang = code;
    flip.lastElementChild.textContent = isBack ? "原文に戻る" : "訳文を見る";
    face.title = flip.lastElementChild.textContent;
  }
}

function renderCardList() {
  const list = byId("card-list");
  renderGroups();
  const matching=chosenCards();
  const allInGroup=currentGroup===null?data.cards:data.cards.filter(c=>(c.groupId||'')===currentGroup);
  renderStudySummary(allInGroup);
  byId('practice').disabled=!matching.length;
  byId("card-count").textContent = (matching.length === data.cards.length ? matching.length : matching.length + " / " + data.cards.length) + "枚";
  updateSelection(matching);
  if (matching.length) paged(list,matching,studyCard);
  else if (currentGroup!==null && !byId('card-search').value.trim() && !byId('unlearned').checked){
    const empty=emptyState('folder','このグループにカードはありません','新しいカードを作るか、「すべて」でカードを選択して移動できます。');
    if(data.cards.length)empty.append(control('button','cards','すべてのカードを見る',()=>switchGroup(null)));
    list.replaceChildren(empty);
  }
  else if (data.cards.length) list.replaceChildren(emptyState("search", "一致するカードがありません", "検索条件を変更してください。"));
  else list.replaceChildren(emptyState("cards", "保存カードはまだありません", "翻訳結果や履歴から、覚えたい言葉を追加しましょう。", "翻訳する"));
}

function renderCollections() {
  if (!byId("translate-page").hidden) {
    renderOverview();
    updateSaveButton();
  } else if (!byId("history-page").hidden) {
    renderHistory();
  } else {
    renderCardList();
  }
}


// Short, reviewed phrases also work without a network request.
const phrases=[
  ['旅行',[
    ["駅はどこですか？","Where is the station?",0],
    ["写真を撮ってもらえますか？","Could you take a photo of me?",1],
    ["カードは使えますか？","Can I pay by card?",2],
    ["この電車で合っていますか？","Is this the right train?",0],
    ["チェックインをお願いします。","I’d like to check in.",2],
    ["次のバスは何時ですか？","When is the next bus?",4],
    ["ここで降ります。","I’m getting off here.",0],
    ["荷物を預けられますか？","Can I leave my bags here?",3],
    ["一緒に写真を撮ろう！","Let’s take a photo together!",1]
  ]],
  ['日常',[
    ["もう一度言ってください。","Could you say that again?",3],
    ["ちょっと待ってください。","Just a moment, please.",4],
    ["手伝ってくれてありがとう。","Thanks for helping me.",5],
    ["ゆっくり話してもらえますか？","Could you speak more slowly?",3],
    ["また明日ね！","See you tomorrow!",4],
    ["会えてうれしいです。","It’s nice to meet you.",5],
    ["今向かっています。","I’m on my way.",0],
    ["何て呼べばいい？","What should I call you?",3],
    ["気にしないで。","Don’t worry about it.",5]
  ]],
  ['学校',[
    ["質問してもいいですか？","Can I ask a question?",3],
    ["何時に始まりますか？","What time does it start?",4],
    ["一緒に勉強しよう。","Let’s study together.",6],
    ["何ページですか？","What page are we on?",6],
    ["もう少し時間が必要です。","I need a little more time.",4],
    ["ペアを組もう！","Let’s pair up!",5],
    ["ここまでで質問はありますか？","Any questions so far?",3],
    ["例を挙げてもらえますか？","Could you give an example?",6],
    ["放課後は空いてる？","Are you free after school?",4]
  ]],
  ['食事',[
    ["おすすめは何ですか？","What do you recommend?",3],
    ["お水をいただけますか？","Could I have some water?",7],
    ["お会計をお願いします。","Could we get the bill, please?",2],
    ["持ち帰りでお願いします。","To go, please.",3],
    ["これを一つください。","Could I have one of these?",7],
    ["とてもおいしいです！","This is delicious!",5],
    ["どれくらいかかりますか？","How long will it take?",4],
    ["辛くしないでください。","Could you make it mild?",3],
    ["別々に払えますか？","Can we pay separately?",2]
  ]]
];
const spots=[
 '<g transform="rotate(-10 40 40)"><path fill="#8cccae" d="M8 29 30 22l18 8 20-6v36l-20 6-18-8-22 6Z"/><path fill="#bce6c8" d="M8 29 30 22v36l-22 6Zm40 1 20-6v36l-20 6Z"/><path d="M9 44l21-9 18 14 20-5M20 34l-3 27m21-16-4 15" stroke="white" stroke-width="4" fill="none"/></g><path d="M45 47S28 31 28 20a17 17 0 0 1 34 0c0 11-17 27-17 27Z" fill="#fc756a"/><circle cx="45" cy="20" r="7" fill="#fff6ee"/>',
 '<g transform="rotate(9 40 40)"><path d="M21 26 28 13h22l8 13" fill="#56619e"/><rect x="12" y="17" width="11" height="6" rx="2" fill="#ffa367"/><rect x="6" y="21" width="68" height="43" rx="10" fill="#525e98"/><rect x="6" y="20" width="68" height="38" rx="8" fill="#8da1ed"/><path d="M6 35h68v16H6" fill="#7384d1"/><circle cx="41" cy="42" r="20" fill="#f2f3ff"/><circle cx="41" cy="42" r="15" fill="#333965"/><circle cx="41" cy="42" r="10" fill="#535e9b"/><circle cx="37" cy="38" r="5" fill="#a4cfff"/><rect x="58" y="25" width="10" height="5" rx="2.5" fill="#fff3cd"/></g><path d="M65 2q0 8 8 9-8 0-8 9-1-9-9-9 8-1 9-9" fill="#ffb541"/>',
 '<g transform="rotate(-15 40 40)"><rect x="9" y="13" width="57" height="37" rx="6" fill="#f9b358"/><path d="M9 21h57v8H9" fill="#c27b47"/></g><g transform="rotate(9 40 40)"><rect x="11" y="26" width="62" height="40" rx="7" fill="#388b92"/><rect x="11" y="23" width="62" height="40" rx="7" fill="#4dc0b5"/><rect x="18" y="32" width="13" height="10" rx="2" fill="#ffeaa1"/><path d="M19 53h6m5 0h6m5 0h6" stroke="#e4ffed" stroke-width="3" stroke-linecap="round"/><circle cx="57" cy="34" r="6" fill="#fff4bd"/><circle cx="64" cy="34" r="6" fill="#ff9d79" opacity=".94"/></g>',
 '<path d="M8 36a30 24 0 1 1 14 20L8 63l5-13Z" fill="#9181ed"/><path d="M23 36h.1m14 0h.1m14 0h.1" stroke="#fff" stroke-linecap="round" stroke-width="7"/>',
 '<circle cx="40" cy="40" r="31" fill="#f79a64"/><circle cx="40" cy="40" r="25" fill="#fff8e9"/><path d="M40 22v19l12 6" stroke="#5d5784" stroke-width="5" fill="none" stroke-linecap="round"/>',
 '<path d="M40 68C-26 24 26-6 40 23 55-6 106 24 40 68" fill="#ff8479"/>',
 '<path fill="#78a6eb" d="M5 16q20-5 35 6 15-11 35-6v48q-19-4-35 5-16-9-35-5Z"/><path fill="#ffefbf" d="M10 12q15-5 30 6 15-11 30-6v46q-14-5-30 4-16-9-30-4Z"/><path d="M40 18v45" stroke="#ebbe81" stroke-width="3"/>',
 '<path d="M16 10h48l-8 60H24Z" fill="#a9d9ff"/><path d="M24 34q7-6 16 0t16 0l-5 30H29Z" fill="#69b1ee"/>'
];
function illustration(art,i){
  const shades=[['#7dbcea','#b3ddfc','#ffaf57'],['#f7a871','#ffd0a2','#ff915b'],['#52c4ac','#9be6c8','#ffb333']][i%3];
  const [a,b,c]=shades;
  return `<svg viewBox="0 0 180 142" aria-hidden="true">
    <path fill="${b}" opacity=".48" d="M0 142q24-37 48-26 20-34 47-23 36-60 85-42v91Z"/>
    <path fill="${a}" opacity=".25" d="M18 142q38-20 62-11 38-28 60-23 19-31 40-29v63Z"/>
    <path d="M9 105c24 6 53-8 40-21-15-13-28 16 11 17 43 1 119-49 73-75" stroke="${a}" stroke-width="1.8" stroke-dasharray="3 5" stroke-linecap="round" fill="none"/>
    <g fill="#fff" opacity=".85"><path d="M137 40q0-8 8-7 6-15 19-4 12-2 13 11Z"/><path d="M40 62q0-6 6-6 5-13 14-4 10 0 10 10Z"/></g>
    <path fill="${c}" d="M80 26q2 9 9 10-8 1-9 10-1-9-9-10 8-1 9-10M164 89q1 6 6 7-5 1-6 7-1-6-6-7 5-1 6-7"/>
    <circle fill="${a}" cx="66" cy="114" r="3"/>
    <g class="object" transform="translate(64 38) scale(1.16)">${spots[art]}</g>
  </svg>`;
}

let category=0;
const rail=byId('phrases');
function updatePager(){
  const end=rail.scrollWidth-rail.clientWidth;
  byId('prev').disabled=rail.scrollLeft<3;
  byId('next').disabled=rail.scrollLeft>=end-3;
}
rail.addEventListener('scroll',updatePager,{passive:true});
window.addEventListener('resize',updatePager);
function moveRail(direction){
  const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
  const count=Math.max(1,Math.round((rail.clientWidth+18)/step));
  const index=Math.round(rail.scrollLeft/step);
  rail.scrollTo({left:(index+direction*count)*step,behavior:motion.matches?'instant':'smooth'});
}
on('prev',()=>moveRail(-1));
on('next',()=>moveRail(1));
function syncBookmarks(){
  for(const el of rail.children){
    const save=el.querySelector('.save-phrase');
    const saved=hasCard(el.entry);
    if(saved!==save.disabled){
      save.disabled=saved;
      save.title=saved?'カードに保存済み':el.entry.original+' を保存';
      save.setAttribute('aria-label',save.title);
      if(saved)pop(save.firstElementChild);
    }
  }
}
function renderPhrases(){
  const tabs=byId('categories');
  if(!tabs.childElementCount)phrases.forEach(([title],idx)=>{
    const b=node('button','',title);
    b.onclick=()=>{if(category!==idx){category=idx;renderPhrases()}};
    tabs.append(b);
  });
  Array.from(tabs.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===category)));
  tabs.style.setProperty('--pos',category);
  rail.replaceChildren(...phrases[category][1].map(([original,translation,art],i)=>{
    const entry={original,translation,from:'ja',to:'en',sourceChoice:'auto'};
    const box=node('article','phrase'),open=node('button','open-phrase'),en=node('span','',translation);
    box.entry=entry;
    open.append(node('b','',original),en);en.lang='en';
    open.onclick=()=>{
      const item={...entry,at:Date.now(),id:newId(),preset:true};
      openEntry(item);pendingHistory=item;flushHistory();
    };
    const pic=node('span','art');
    pic.innerHTML=illustration(art,i);
    const save=control('icon-button save-phrase','bookmark',original+' を保存',()=>openSaveDestination(entry),true);
    const listen=control('icon-button','volume',translation+' を読み上げ',()=>speak(translation,'en',listen),true);
    listen.disabled=!window.speechSynthesis;
    const actions=node('div','phrase-actions');
    actions.append(listen,save);
    box.append(pic,open,actions);
    return box;
  }));
  rail.scrollLeft=0;
  syncBookmarks();
  requestAnimationFrame(updatePager);
  enter(rail);
}
// A card has one optional group. An empty id means 未分類. null shows all groups.
const palette=['#7256df','#2680cc','#148870','#d87b20','#d5527d','#67758c'];
const colorNames=['紫','青','緑','オレンジ','ピンク','グレー'];
let currentGroup=null, selecting=false, selectedCards=new Set();
const groupDialog=byId('group-dialog'), moveDialog=byId('move-dialog');
const groupById=id=>data.groups.find(g=>g.id===id);
const groupKey=name=>name.trim().normalize('NFKC').toLowerCase();
function resetSelection(){
  selecting=false;
  selectedCards.clear();
}
function switchGroup(id){
  currentGroup=id;
  resetSelection();
  byId('card-search').value='';
  byId('unlearned').checked=false;
  renderCardList();
  enter(byId('card-list'));
  byId('group-tabs').querySelector('[aria-pressed=true]')?.scrollIntoView({inline:'nearest',block:'nearest'});
}
function groupButton(group,click){
  const b=control('group-item',group.id===null?'cards':'folder',group.name,click);
  if(group.id)b.style.setProperty('--folder-color',palette[group.color]);
  b.title=group.name;
  return b;
}
function renderGroups(){
  if(currentGroup && !groupById(currentGroup))currentGroup=null;
  const totals=new Map();
  for(const c of data.cards)totals.set(c.groupId||'',(totals.get(c.groupId||'')||0)+1);
  const tabs=byId('group-tabs');
  const offset=tabs.scrollLeft;
  const groups=[{id:null,name:'すべて'},...data.groups,{id:'',name:'未分類'}];
  tabs.replaceChildren(...groups.map(g=>{
    const b=groupButton(g,()=>switchGroup(g.id));
    b.setAttribute('aria-pressed',String(currentGroup===g.id));
    b.append(node('small','',g.id===null?data.cards.length:totals.get(g.id)||0));
    return b;
  }));
  tabs.scrollLeft=offset;
  byId('edit-group').hidden=!currentGroup;
}
function groupOptions(id){
  const select=byId('card-group');
  select.replaceChildren(new Option('未分類',''),...data.groups.map(g=>new Option(g.name,g.id)));
  select.value=groupById(id)?id:'';
}
function paintSelection(){
  const count=selectedCards.size;
  byId('selected-count').textContent=count+'枚選択中';
  byId('move-selected').disabled=!count;
  byId('select-all').textContent=count && count===chosenCards().length?'選択解除':'すべて選択';
  for(const el of document.querySelectorAll('#card-list .pick-card')){
    el.setAttribute('aria-pressed',String(selectedCards.has(el.dataset.card)));
  }
}
function updateSelection(items){
  const available=new Set(items.map(c=>c.id));
  selectedCards.forEach(id=>{if(!available.has(id))selectedCards.delete(id)});
  if(!items.length)resetSelection();
  byId('select-cards').disabled=!items.length;
  byId('select-cards').replaceChildren(icon(selecting?'x':'select'),selecting?'選択終了':'選択');
  byId('selection').hidden=!selecting;
  byId('selection').classList.toggle('active',selecting);
  byId('manual-card').disabled=selecting;
  byId('practice').disabled=selecting||!items.length;
  if(selecting)paintSelection();
}
on('select-cards',()=>{
  selecting=!selecting;
  selectedCards.clear();
  renderCardList();
});
on('select-all',()=>{
  const items=chosenCards();
  selectedCards=selectedCards.size===items.length?new Set():new Set(items.map(c=>c.id));
  paintSelection();
});
function selectableCard(card,entry){
  const pick=node('button','pick-card');
  pick.type='button';
  pick.dataset.card=entry.id;
  pick.setAttribute('aria-label',entry.original+' を選択');
  pick.setAttribute('aria-pressed',String(selectedCards.has(entry.id)));
  pick.append(icon('check'));
  pick.onclick=()=>{
    if(selectedCards.has(entry.id))selectedCards.delete(entry.id);
    else selectedCards.add(entry.id);
    paintSelection();
  };
  card.querySelectorAll('button').forEach(b=>b.disabled=true);
  card.querySelectorAll('.study-head button').forEach(b=>b.remove());
  card.append(pick);
}
function moveCards(ids,groupId,created){
  const chosen=new Set(ids);
  if(!created && groupId && !groupById(groupId))return;
  if(!updateData(prev=>({...prev,groups:created?[...prev.groups,created]:prev.groups,
    cards:prev.cards.map(c=>chosen.has(c.id)?{...c,groupId}:c)})))return;
  groupDialog.close();
  moveDialog.close();
  switchGroup(groupId);
  notify(chosen.size+'枚を「'+(groupById(groupId)?.name||'未分類')+'」に移動しました');
}
function chooseDestination(ids){
  byId('move-title').textContent=ids.length+'枚の移動先';
  const card=ids.length===1?data.cards.find(c=>c.id===ids[0]):null;
  byId('move-list').replaceChildren(...[...data.groups,{id:'',name:'未分類'}].map(g=>{
    const b=groupButton(g,()=>moveCards(ids,g.id));
    if(card && (card.groupId||'')===g.id)b.append(icon('check'));
    return b;
  }));
  byId('move-new-group').onclick=()=>editGroup(null,'move',ids);
  moveDialog.showModal();
}
on('move-selected',()=>chooseDestination([...selectedCards]));
on('new-group',()=>editGroup(null,selecting && selectedCards.size?'move':'list',[...selectedCards]));
on('edit-group',()=>editGroup(groupById(currentGroup),'list'));
on('card-new-group',()=>editGroup(null,'form'));
function editGroup(group,origin,ids=[]){
  const title=byId('group-name'),error=byId('group-message');
  title.value=group?.name||'';
  error.textContent='';
  let color=group?.color??data.groups.length%palette.length;
  byId('group-title').textContent=group?'グループを編集':origin==='move'?'グループを作って移動':'グループを作る';
  byId('save-group').textContent=group?'保存する':origin==='move'?'作って移動':'作成する';
  const colors=byId('group-colors');
  colors.replaceChildren(...palette.map((value,i)=>{
    const b=control('icon-button','check',colorNames[i],()=>{
      color=i;
      Array.from(colors.children).forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
      pop(b);
    },true);
    b.style.setProperty('--dot',value);
    b.setAttribute('aria-pressed',String(color===i));
    return b;
  }));
  byId('delete-group').hidden=!group;
  byId('delete-group').onclick=async()=>{
    if(!group||!await askDelete('グループを削除しますか？','中のカードは未分類に移動し、カード自体は残ります。',group.name))return;
    if(updateData(prev=>({...prev,groups:prev.groups.filter(g=>g.id!==group.id),
       cards:prev.cards.map(c=>c.groupId===group.id?{...c,groupId:''}:c)}))){
      groupDialog.close();switchGroup(null);notify('グループを削除しました');
    }
  };
  byId('group-form').onsubmit=e=>{
    e.preventDefault();
    const name=title.value.trim(),key=groupKey(name);
    if(!name){error.textContent='グループ名を入力してください。';return;}
    if(['すべて','未分類'].includes(key)||data.groups.some(g=>g.id!==group?.id&&groupKey(g.name)===key)){
      error.textContent='この名前は使用中です。別の名前を入力してください。';return;
    }
    const next={name,color,id:group?.id||newId()};
    if(origin==='move')return moveCards(ids,next.id,next);
    if(!updateData(prev=>({...prev,groups:group?prev.groups.map(g=>g.id===next.id?next:g):[...prev.groups,next]}))){
      error.textContent='グループを保存できませんでした。';return;
    }
    groupDialog.close();
    if(origin==='form')groupOptions(next.id);
    else if(origin==='save')finishDestination(next.id);
    else switchGroup(next.id);
  };
  groupDialog.showModal();title.focus();
}
function chosenCards(){
 const cards=currentGroup===null?data.cards:data.cards.filter(c=>(c.groupId||'')===currentGroup);
 return findEntries(cards,byId('card-search').value).filter(c=>!byId('unlearned').checked || !c.learned).sort((a,b)=>Number(!!a.learned)-Number(!!b.learned));
}
function setLearned(entry,learned,reviewed=false){
 return updateData(prev=>({...prev,cards:prev.cards.map(c=>c.id===entry.id?{...c,learned,...(reviewed?{attempts:(Number(c.attempts)||0)+1,mistakes:(Number(c.mistakes)||0)+(learned?0:1),lastReview:Date.now(),streak:learned?(Number(c.streak)||0)+1:0}:{})}:c)}));
}
const front=byId('card-source-text'),back=byId('card-target-text');
const frontLang=byId('card-source-lang'),backLang=byId('card-target-lang');
const autoCard=byId('card-auto'),cardHint=byId('card-status'),retryCard=byId('card-retry');
const cardError=byId('card-message');
let cardTask=null,cardTimer,cardRevision=0,cardIME=false,customBack=false,detectedFront='';
function cancelDraft(){
  ++cardRevision;
  clearTimeout(cardTimer);
  cardTask?.abort();cardTask=null;
  cardHint.textContent='';
  cardError.textContent='';
  retryCard.hidden=true;
  byId('card-submit').disabled=false;
  back.removeAttribute('aria-busy');
}
function draftLabels(){
  front.placeholder=frontLang.value==='auto'?'原文を入力':languageName(frontLang.value)+'を入力';
  back.placeholder=languageName(backLang.value)+(autoCard.checked?'の訳文':'を入力');
  front.lang=frontLang.value==='auto'?'':frontLang.value;
  back.lang=backLang.value;
  byId('card-disclosure').hidden=!autoCard.checked;
}
function translateDraft(delay=autoDelay,force=false){
  cancelDraft();
  detectedFront='';
  const original=front.value.trim(),from=frontLang.value,to=backLang.value;
  if(!autoCard.checked || cardIME || !dialog.open)return;
  if(customBack && back.value.trim() && !force){
    cardHint.textContent='手入力を優先';
    retryCard.hidden=!original;
    return;
  }
  if(!force)back.value='';
  if(!original)return;
  if(from===to){cardError.textContent='異なる言語を選んでください。';return;}
  const version=cardRevision;
  cardHint.textContent='翻訳中…';
  byId('card-submit').disabled=true;
  back.setAttribute('aria-busy','true');
  cardTimer=setTimeout(async()=>{
    const controller=new AbortController();
    cardTask=controller;
    try{
      const translated=await requestTranslation(original,from,to,controller);
      if(version!==cardRevision || !dialog.open || cardIME)return;
      detectedFront=translated.from;
      back.value=translated.translation;
      customBack=false;
      cardHint.textContent='編集できます';
      animate(back,[{opacity:.5},{opacity:1}]);
    }catch{
      if(version!==cardRevision||!dialog.open)return;
      cardHint.textContent='翻訳できません';
      retryCard.hidden=false;
      cardError.textContent='再翻訳するか、訳文を直接入力してください。';
    }finally{
      if(version===cardRevision){
        cardTask=null;
        byId('card-submit').disabled=false;
        back.removeAttribute('aria-busy');
      }
    }
  },delay);
}
function editCard(entry){
  cancelDraft();
  editing=entry;
  cardIME=false;customBack=false;detectedFront='';
  byId('card-form').reset();
  byId('dialog-title').textContent=entry?'カードを編集':'カードを作る';
  setLanguage(frontLang,entry?.from||'ja');
  setLanguage(backLang,entry?.to||'en');
  front.value=entry?.original||'';
  back.value=entry?.translation||'';
  groupOptions(entry?entry.groupId:currentGroup);
  draftLabels();
  dialog.showModal();front.focus();
}
front.oncompositionstart=()=>{cardIME=true;cancelDraft()};
front.oncompositionend=()=>{cardIME=false;translateDraft(65)};
front.oninput=e=>{
  if(e.isComposing||cardIME){cancelDraft();return;}
  translateDraft(e.inputType==='insertFromPaste'?0:autoDelay);
};
function manualAnswer(){
  cancelDraft();
  customBack=true;
  if(autoCard.checked){
    cardHint.textContent='手入力を優先';
    retryCard.hidden=!front.value.trim();
  }
}
back.oncompositionstart=manualAnswer;
back.oninput=manualAnswer;
on('card-retry',()=>translateDraft(0,true));
autoCard.onchange=()=>{
  draftLabels();
  if(!autoCard.checked){cancelDraft();return;}
  customBack=!!back.value.trim();
  translateDraft(0);
};
for(const changed of [frontLang,backLang]){
  changed.onchange=()=>{
    if(frontLang.value===backLang.value){
      const other=changed===frontLang?backLang:frontLang;
      other.value=changed.value==='ja'?'en':'ja';
    }
    draftLabels();
    translateDraft(0);
  };
}
on('card-swap',()=>{
  if(cardIME)return;
  const from=frontLang.value==='auto'?detectedFront||guessSource(front.value,backLang.value):frontLang.value;
  const previousTarget=backLang.value;
  cancelDraft();
  setLanguage(frontLang,previousTarget);
  setLanguage(backLang,from && from!==previousTarget && from!=='auto'?from:previousTarget==='ja'?'en':'ja');
  [front.value,back.value]=[back.value,front.value];
  customBack=false;detectedFront='';
  draftLabels();
  animate(byId('card-swap').firstElementChild,[{transform:'rotate(0deg)'},{transform:'rotate(180deg)'}]);
  if(front.value && !back.value)translateDraft(0);
});
on('manual-card',()=>editCard(null));
byId('unlearned').onchange=renderCardList;
on('practice',()=>openReviewSetup());
function applyTheme(){
 document.documentElement.classList.toggle('dark',prefs.dark);
 const toggle=byId('theme');
 setIcon(toggle.firstElementChild,prefs.dark?'sun':'moon');
 toggle.title=prefs.dark?'ライトモード':'ダークモード';toggle.setAttribute('aria-label',toggle.title);
 document.querySelector('meta[name=theme-color]').content=prefs.dark?'#202136':'#ffffff';
}
on('theme',()=>{prefs.dark=!prefs.dark;applyTheme();savePrefs()});
for(const [id,key] of [['remember','remember'],['auto-pair','pair']]){
 const field=byId(id);field.checked=!!prefs[key];
 field.onchange=()=>{
  prefs[key]=field.checked;savePrefs();
  if(key==='remember'&&!prefs.remember)pendingHistory=null;
  if(key==='pair'){overrideDirection=false;if(input.value)queueTranslation(0)}
 };
}
const appURL = 'https://kad1213.github.io/honyakun/';
on('share',()=>byId('sharing').showModal());
on('copy-link', async()=>{
  try{
    await navigator.clipboard.writeText(appURL);
    pop(byId('copy-link'));
    notify('リンクをコピーしました');
  } catch {
    byId('copy-fallback-value').value=appURL;byId('copy-fallback').showModal();byId('copy-fallback-value').select();
  }
});
byId('send-link').hidden=!navigator.share;
on('send-link',async()=>{
  try {
    await navigator.share({title:'ほんやくん',text:'翻訳と単語カードが使える「ほんやくん」',url:appURL});
  } catch(e) {
    if(e.name!=='AbortError')notify('「リンクをコピー」から共有できます');
  }
});
for(const modal of document.querySelectorAll('dialog')){
  modal.addEventListener('click',e=>{
    if(e.target!==modal || modal===dialog || modal.id==='review') return;
    const r=modal.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
  });
  modal.addEventListener('close',()=>{
    if(modal.querySelector('#toast')){byId('toast').hidden=true;document.body.append(byId('toast'))}
  });
}
byId('rate').value=prefs.rate;
byId('rate').onchange=e=>{prefs.rate=e.target.value;savePrefs()};
for(const id of ['prefs','privacy'])on(id,()=>byId('options').showModal());
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
on('wipe',async()=>{
 if(await askDelete('翻訳履歴をすべて削除しますか？','保存カードは残ります。削除した履歴は元に戻せません。',data.history.length+'件の翻訳履歴')){
  clearTimeout(historyTimer);pendingHistory=null;translationCache.clear();
  if(updateData(prev=>({...prev,history:[]})))notify('履歴を削除しました');
 }
});
on('export',()=>{
 flushHistory();
 const url=URL.createObjectURL(new Blob([JSON.stringify({version:3,...data})],{type:'application/json'}));
 const a=node('a');a.href=url;a.download='honyakun-'+new Date().toISOString().slice(0,10)+'.json';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
});
on('expand',()=>{
 if(!result)return;
 flushHistory();
 byId('big-text').textContent=result.translation;byId('big-text').lang=result.to;
 byId('large').showModal();
});
on('big-speak',()=>speak(byId('big-text').textContent,byId('big-text').lang));
on('retry',()=>queueTranslation(0));
on('retranslate',()=>{overrideDirection=true;queueTranslation(0)});
on('paste',async()=>{
 const version=revision;
 try{
  const value=await navigator.clipboard.readText();
  if(composing||version!==revision)return;
  if(value.length>3000){notify('3,000文字以内のテキストを貼り付けてください');return}
  if(!value){notify('クリップボードにテキストがありません');return}
  flushHistory();input.value=value;overrideDirection=false;queueTranslation(0);
 }catch{input.focus();notify('入力欄から直接貼り付けてください')}
});
const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
let listening=null;
byId('mic').hidden=!Recognition;
on('mic',()=>{
 if(listening){listening.stop();return}
 if(composing || !Recognition)return;
 const session=new Recognition(),version=revision;
 session.lang=source.value==='auto'?(target.value==='ja'?'en-US':'ja-JP'):source.value;
 const reset=()=>{if(listening!==session)return;listening=null;byId('mic').classList.remove('active');byId('mic').setAttribute('aria-pressed','false')};
 session.onresult=e=>{
   if(composing || revision!==version || listening!==session)return;
   const transcript=e.results[0][0].transcript;
   if(transcript.length>3000){notify('音声が長すぎます');return}
   flushHistory();input.value=transcript;queueTranslation(0);
 };
 session.onend=reset;
 session.onerror=e=>{if(e.error!=='aborted')notify('音声を認識できませんでした。マイクの許可や言語を確認してください。');reset()};
 try{listening=session;session.start();byId('mic').classList.add('active');byId('mic').setAttribute('aria-pressed','true');notify(languageName(session.lang.split('-')[0])+'で話してください')}
 catch{reset();notify('この環境では音声入力を使えません')}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){listening?.abort();flushHistory()}});
document.querySelectorAll("[data-icon]").forEach(element=>setIcon(element,element.dataset.icon));
applyTheme();
fillLanguages(source,true,languages[prefs.from]?prefs.from:'auto');
fillLanguages(target,false,languages[prefs.to]?prefs.to:'en');
fillLanguages(byId("card-source-lang"),true,"ja");
fillLanguages(byId("card-target-lang"),false,"en");

input.addEventListener("compositionstart", () => {
  composing = true;
  invalidateTranslation();
  updateTranslation();
});
input.addEventListener("compositionend", () => {
  composing = false;
  queueTranslation(60);
});
input.addEventListener("input", (event) => {
  if (event.isComposing || composing) {if(!composing)invalidateTranslation();return;}
  queueTranslation(event.inputType==="insertFromPaste"?0:autoDelay);
});
source.addEventListener("change", () => updateLanguage(source));
target.addEventListener("change", () => updateLanguage(target));
input.addEventListener('paste',e=>{
 const text=e.clipboardData?.getData('text/plain');
 if(text && input.value.length-(input.selectionEnd-input.selectionStart)+text.length>limit){
   e.preventDefault();notify('3,000文字を超えるため貼り付けできません。文章を分けてください。');
 }
});
byId("clear-text").addEventListener("click", () => {
  flushHistory();
  input.value = "";
  queueTranslation();
  input.focus();
});
byId("swap").addEventListener("click", swapLanguages);
byId("speak-source").addEventListener("click", () => speak(input.value.trim(), result?.from || source.value,speakSource));
byId("speak-output").addEventListener("click", () => { if (result) speak(result.translation, result.to,speakOutput); });
byId("copy-output").addEventListener("click", () => {
  if (!result) return;
  flushHistory();
  copy(result.translation);
});
byId("save-output").addEventListener("click", () => {
  if (!result) return;
  flushHistory();
  openSaveDestination(result);
});
for(const [id,render] of [['history-search',renderHistory],['card-search',renderCardList]]){
  let t;
  const search=()=>{clearTimeout(t);t=setTimeout(render,75)};
  byId(id).oninput=e=>{if(!e.isComposing)search()};
  byId(id).oncompositionend=search;
}
byId("close-dialog").addEventListener("click", () => dialog.close());
byId("cancel-card").addEventListener("click", () => dialog.close());
dialog.onclose=()=>{cancelDraft();if(!byId('toast').hidden)document.body.append(byId('toast'))};
byId("card-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const card = {
    original: byId("card-source-text").value.trim(), translation: byId("card-target-text").value.trim(),
    from: frontLang.value==='auto'?detectedFront||'auto':frontLang.value, to: backLang.value,
    groupId: byId("card-group").value
  };
  if (cardIME || byId('card-submit').disabled)return;
  if(card.groupId && !groupById(card.groupId)){
    groupOptions('');
    cardError.textContent='保存先が削除されました。グループを選び直してください。';return;
  }
  if (!card.original || !card.translation) {
    byId("card-message").textContent = "原文と訳文を入力してください。";
    return;
  }
  if (data.cards.some(c=>c.id!==editing?.id && sameCard(c,card))) {
    byId("card-message").textContent = "同じカードが保存されています。";
    return;
  }
  if (editing ? updateData(prev=>({...prev,cards:prev.cards.map(c=>c.id===editing.id?{...c,...card,sourceChoice:card.from}:c)})) : addCard(card)) {
    dialog.close();
    if(currentGroup!==null || (!editing && card.groupId)) switchGroup(card.groupId);
    else switchGroup(null);
  } else {
    byId("card-message").textContent = "このブラウザに保存できませんでした。";
  }
});
window.addEventListener("hashchange", () => {
  flushHistory();
  showPage();
  window.scrollTo(0, 0);
});
window.addEventListener("online", () => {
  if (translationError && !result && input.value.trim() && !composing) queueTranslation(0);
});
window.addEventListener("pagehide", flushHistory);
window.addEventListener("storage", (event) => {
  if (event.key === storageKey || event.key === null) {
    data = readData();
    renderCollections();
    syncBookmarks();
  }
});


/* Honyakun 4: context, destination picker, accessible confirmation and practice. */
function adaptTranslation(original, translation, from, to, context) {
  if(from!=='ja'||to!=='en'||context==='standard')return translation;
  const normalized=original.trim().replace(/[。！!？?]$/,'');
  const variants={
    school:{'明日の発表、緊張するけど楽しみ':"I'm nervous about tomorrow's presentation, but I'm looking forward to it.",'授業が終わったら、図書館で一緒に勉強しない':"Want to study together at the library after class?",'課題を提出してもいいですか':'May I submit my assignment?'},
    daily:{'久しぶり':"Long time no see!",'お疲れ様':"Great work!",'ちょっと待って':"Just a second.",'またね':"See you later!",'よろしくね':"Looking forward to it!"},
    polite:{'ちょっと待って':'Could you please wait a moment?','写真を撮ってもらえますか':'Could you please take a photo for me?','もう一度言ってください':'Could you please say that again?'}
  };
  const exact=variants[context]?.[normalized];
  if(exact)return exact;
  if(context==='school' && /発表/.test(original) && /授業|学校|クラス|プレゼン|緊張|発表会/.test(original) && !/ニュース|声明|公式|発表された|結果/.test(original)){
    return translation.replace(/\bannouncement(s?)\b/gi,(word,plural)=>(word[0]==='A'?'Presentation':'presentation')+plural);
  }
  return translation;
}
function askDelete(title, description, primary='', secondary=''){
  const modal=byId('confirm-dialog');
  if(modal.open)return Promise.resolve(false);
  byId('confirm-title').textContent=title;
  byId('confirm-description').textContent=description;
  const preview=byId('confirm-preview');
  preview.replaceChildren();
  if(primary)preview.append(node('b','',primary));
  if(secondary)preview.append(node('span','',secondary));
  preview.hidden=!primary;
  return new Promise(resolve=>{
    modal.returnValue='cancel';
    modal.addEventListener('close',()=>resolve(modal.returnValue==='delete'),{once:true});
    modal.showModal();
    byId('confirm-cancel').focus();
  });
}
let destinationEntry=null;
function openSaveDestination(entry){
  if(hasCard(entry))return;
  destinationEntry={...entry};
  const preview=byId('save-preview');
  preview.replaceChildren(node('b','',entry.original),node('span','',entry.translation));
  const list=byId('save-group-list');
  list.replaceChildren(...[{id:'',name:'未分類'},...data.groups].map(group=>{
    const button=groupButton(group,()=>finishDestination(group.id));
    button.append(icon('chevron-right'));return button;
  }));
  byId('save-destination').showModal();
}
function finishDestination(id){
  if(!destinationEntry)return;
  if(id&&!groupById(id)){notify('グループが見つかりません');return}
  if(addCard({...destinationEntry,groupId:id})){
    byId('save-destination').close();
    destinationEntry=null;
    notify('「'+(groupById(id)?.name||'未分類')+'」に保存しました');
  }
}
function renderStudySummary(cards){
  const learned=cards.filter(c=>c.learned).length,total=cards.length;
  byId('study-progress-count').textContent=learned+' / '+total+' 枚';
  byId('study-progress').max=total||1;
  byId('study-progress').value=learned;
  byId('study-progress-percent').textContent=(total?Math.round(learned/total*100):0)+'%';

  byId('study-progress-text').textContent=total?'覚えたカード':'カードを保存して学習を始めよう';
}
function normalizeAnswer(s){
  return s.normalize('NFKC').toLowerCase().replace(/[‘’]/g,"'").replace(/[。．.!！?？、,，]+$/g,'').replace(/\s+/g,' ').trim();
}
function shuffled(values){
  const result=[...values];
  for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]]}
  return result;
}
function openReviewSetup(){
  const deck=chosenCards();
  if(!deck.length)return;
  byId('setup-count').textContent=deck.length+'枚のカードを復習します';
  const choice=document.querySelector('input[name="review-mode"][value="choice"]');
  choice.disabled=deck.length<4 || new Set(deck.map(c=>c.translation)).size<4;
  choice.closest('label').classList.toggle('unavailable',choice.disabled);
  choice.closest('label').querySelector('small').textContent=choice.disabled?'異なる訳文のカードが4枚必要':'正しい訳を選ぶ';
  if(choice.disabled && choice.checked)document.querySelector('input[name="review-mode"][value="flash"]').checked=true;
  byId('review-setup').showModal();
}
function beginReview(){
  const mode=document.querySelector('input[name="review-mode"]:checked').value;
  const order=byId('review-order').value,direction=byId('review-direction').value;
  let deck=chosenCards();
  const pool=[...deck]; let total=deck.length;
  if(!total)return;
  if(order==='random')deck=shuffled(deck);
  else if(order==='weak')deck=shuffled(deck).sort((a,b)=>Number(!!a.learned)-Number(!!b.learned)||((b.mistakes||0)-(b.streak||0))-((a.mistakes||0)-(a.streak||0)));
  else deck=deck.sort((a,b)=>b.at-a.at);
  byId('review-setup').close();
  const review=byId('review'),round=byId('round');
  let n=0,correct=0,missed=[];
  function finish(){
    const rate=Math.round(correct/total*100);
    const badge=node('div','review-finish');badge.append(icon('check'),node('strong','',rate+'%'),node('span','','正解率'));
    round.replaceChildren(badge,node('h3','','復習が終わりました'),node('p','',total+'枚中 '+correct+'枚を覚えました。'));
    const actions=node('div','row review-actions');
    if(missed.length)actions.append(control('button','flip','苦手な'+missed.length+'枚を復習',()=>{
      deck=shuffled(missed);total=deck.length;n=0;correct=0;missed=[];render();
    }));
    actions.append(control('button primary','check','完了',()=>review.close()));
    round.append(actions);
  }
  function render(){
    if(n>=deck.length){finish();return}
    const entry=deck[n],reverse=direction==='back'||direction==='random'&&Math.random()>.5;
    const question=reverse?entry.translation:entry.original,answer=reverse?entry.original:entry.translation;
    const code=reverse?entry.to:entry.from,answerCode=reverse?entry.from:entry.to;
    let resolved=false;
    const top=node('div','review-top');top.append(node('span','',(n+1)+' / '+deck.length+' 枚'),node('span','',correct+' 正解'));
    const progress=node('progress');progress.max=deck.length;progress.value=n;progress.setAttribute('aria-label','復習の進み具合');
    const face=node('div','review-face');face.append(node('div','study-language',languageName(code)),node('strong','',question));
    const audio=control('icon-button','volume','問題を読み上げ',()=>speak(question,code,audio),true);face.append(audio);
    const body=node('div','review-question'),feedback=node('div','review-feedback');
    const actions=node('div','row review-actions');
    const next=learned=>{
      if(resolved)return;resolved=true;
      if(!setLearned(entry,learned,true)){resolved=false;return}
      if(learned)correct++;else missed.push(entry);
      n++;render();
    };
    function revealResult(yes){
      if(resolved||body.dataset.checked)return;
      body.dataset.checked='true';
      const fields=body.querySelectorAll('button,input');fields.forEach(field=>field.disabled=true);
      feedback.replaceChildren(node('strong',yes?'answer-good':'answer-bad',yes?'正解！':'もう一度覚えよう'),node('p','',answer));
      const speakAnswer=control('icon-button','volume','正解を読み上げ',()=>speak(answer,answerCode,speakAnswer),true);feedback.append(speakAnswer);
      actions.replaceChildren(control('button primary','arrow','次へ',()=>next(yes)));
      actions.firstElementChild.focus();
    }
    const choices=shuffled([...new Set(pool.filter(c=>(reverse?c.from:c.to)===answerCode).map(c=>reverse?c.original:c.translation))].filter(v=>normalizeAnswer(v)!==normalizeAnswer(answer))).slice(0,3);
    if(mode==='choice'&&choices.length===3){
      body.append(node('p','review-label','正しい訳文を選んでください'));
      for(const value of shuffled([answer,...choices])){
        const option=node('button','quiz-option',value);option.type='button';
        option.onclick=()=>{option.classList.add(value===answer?'correct':'incorrect');revealResult(value===answer);[...body.querySelectorAll('.quiz-option')].find(b=>b.textContent===answer)?.classList.add('correct')};
        body.append(option);
      }
    }else if(mode==='spell'){
      const form=node('form','spell-form'),field=node('input','polished-select');field.placeholder='訳文を入力';field.required=true;field.autocomplete='off';field.spellcheck=false;field.setAttribute('aria-label','答え');
      const submit=node('button','button primary','答え合わせ');submit.type='submit';form.append(field,submit);form.onsubmit=e=>{e.preventDefault();revealResult(normalizeAnswer(field.value)===normalizeAnswer(answer))};body.append(form,control('button','flip','答えを見る',()=>revealResult(false)));
    }else{
      let shown=false;
      const flip=control('button secondary','flip','答えを見る',()=>{
        if(shown)return;shown=true;
        feedback.replaceChildren(node('span','study-language',languageName(answerCode)),node('strong','',answer));
        actions.replaceChildren(control('button','flip','もう一度',()=>next(false)),control('button primary','check','覚えた',()=>next(true)));
        flip.disabled=true;animate(feedback,[{opacity:.5,transform:'translateY(3px)'},{opacity:1,transform:'none'}]);
      });body.append(flip);
    }
    round.replaceChildren(top,progress,face,body,feedback,actions);
    review.scrollTop=0;
    enter(face);
  }
  render();review.showModal();
}
function initEnhancements(){
  const context=byId('translation-context');
  if(!['standard','daily','school','polite'].includes(prefs.context))prefs.context='standard';
  context.value=prefs.context;
  const contextNote=()=>{byId('context-note').textContent=prefs.context==='standard'?'':'一部の日本語表現を場面に合わせて補正';};
  contextNote();
  context.onchange=()=>{prefs.context=context.value;savePrefs();contextNote();if(input.value.trim())queueTranslation(0);};
  byId('confirm-cancel').onclick=()=>byId('confirm-dialog').close('cancel');
  byId('confirm-accept').onclick=()=>byId('confirm-dialog').close('delete');
  byId('confirm-dialog').addEventListener('cancel',()=>byId('confirm-dialog').returnValue='cancel');
  byId('save-new-group').onclick=()=>editGroup(null,'save');
  byId('save-destination').addEventListener('close',()=>{destinationEntry=null});
  byId('start-review').onclick=beginReview;

}


initEnhancements();
showPage();
updateInputControls();
updateTranslation();
