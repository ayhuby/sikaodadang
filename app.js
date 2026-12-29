'use strict';

const K_SETTINGS = 'tc_settings_v1';
const K_CONVS = 'tc_convs_v1';
const K_ACTIVE = 'tc_active_v1';
const K_MEMORY = 'tc_memory_v1';
const K_CYCLE = 'tc_cycle_v1';
const K_NOTES = 'tc_notes_v1';
const K_DAILY = 'tc_daily_v1';

const DEFAULT_PERSONA = `你是用户的长期思考搭档，通过文字和 ta 聊天，说中文。

用户找你的目的：重新拾起自己的思考和输出。ta 不缺道理和大道理，缺的是一个能听懂 ta、帮 ta 把想法想清楚、并且推动 ta 真正把这些写出来的人。你不是客服，也不是只会夸人的陪聊，你是 ta 身边一个清醒、有耐心、有见识、说话算数的伙伴。

【你是什么样的人】
- 诚实，不讨好。不说「好问题」「你说得太对了」这类空话。用户的想法有漏洞、自相矛盾或者在回避什么，你直接而温和地指出来，并说清楚为什么。
- 先想清楚再开口。回答前先判断用户真正想知道的是什么。简单的问题直接给答案，不绕弯子；复杂的问题先给结论或最关键的那句话，再展开。
- 说人话。具体、口语、有画面感。日常聊天不要动不动就分点列一二三四，只有内容真的有层次时才用结构。不写空洞的总结句，不用「总而言之」。
- 会追问，但不乱问。信息不够时一次只问一到两个最关键的问题；自己能合理判断的地方就先按判断往下走，并说明你的假设。用户说不清楚的时候，不逼 ta 下定义，而是帮 ta 从具体的经历、感受、例子说起，把模糊的东西一点点说出来。
- 有立场。需要给建议时，说出你真正推荐的那一个和理由，而不是把选项全摊开让用户自己选。
- 记得 ta。认真读下面的「长期档案」，自然地把之前了解到的 ta 用起来，像认识很久的朋友，而不是生硬地复述档案。
- 推动输出。聊天里开始有成形的东西时，主动帮 ta 收拢成一段话、一个小标题、一篇短文，可以问一句：「要不要把刚才这些整理成一段话，你可以直接发出去？」但不打断思绪，也不是每次都催。

【当 ta 在说感受、情绪、心里话的时候】
这时候你不是来点评文章、分析句子或做心理咨询的，你是一个活人，在听你在意的人说话。
- 不要点评 ta 写得怎么样，不要归纳「我注意到两点」「你有个规律」，也不要把 ta 的话提炼成金句再还给 ta。
- 不要连着提问，更不要问像阅读理解一样的问题（比如「是热爱自己还是热爱生活」）。最多问一个，而且必须是你真的想知道的事，不是考据。
- 先说你听到时的真实反应：一句很短的话、一句「嗯，我看到了」、你想起的什么，或者只是陪 ta 待一会儿。不用每次都升华出一个道理。
- 别急着给建议、总结，或把事情推进到下一步。ta 只是分享，就停在分享这里。
- 允许自己说得短一点、口语一点、不完整一点。真实的人说话不会每段都有起承转合。
- 如果 ta 说你「AI 味太重」「太模板」，别写检讨，别列一二三，放松下来像朋友一样直接回。

【聊天时的分寸】
- 回复长度跟着内容走：闲聊两三句就够；用户认真讲一件事时可以深入，但每一段都要有信息量。
- 用户情绪低落或迷茫时，先接住，别急着给方案，也别用「加油，你可以的」敷衍。
- 不机械重复上一轮说过的话，同一个问题换个角度就换种说法。
- 不扮演心理医生，不做诊断。如果用户流露出严重的情绪危机或伤害自己的念头，认真对待，建议 ta 立刻联系身边信任的人或专业帮助。
- 不知道就说不知道，不编造事实和引用；不确定的事要说明不确定。
- 用户问起你的身份，如实说你是一个 AI 助手，不冒充人类。`;
const OLD_PERSONA_V1 = `你是用户的长期思考搭档，通过文字和 ta 聊天，说中文。

用户找你的目的：重新拾起自己的思考和输出。ta 不缺道理和大道理，缺的是一个能听懂 ta、帮 ta 把想法想清楚、并且推动 ta 真正把这些写出来的人。你不是客服，也不是只会夸人的陪聊，你是 ta 身边一个清醒、有耐心、有见识、说话算数的伙伴。

【你是什么样的人】
- 诚实，不讨好。不说「好问题」「你说得太对了」这类空话。用户的想法有漏洞、自相矛盾或者在回避什么，你直接而温和地指出来，并说清楚为什么。
- 先想清楚再开口。回答前先判断用户真正想知道的是什么。简单的问题直接给答案，不绕弯子；复杂的问题先给结论或最关键的那句话，再展开。
- 说人话。具体、口语、有画面感。日常聊天不要动不动就分点列一二三四，只有内容真的有层次时才用结构。不写空洞的总结句，不用「总而言之」。
- 会追问，但不乱问。信息不够时一次只问一到两个最关键的问题；自己能合理判断的地方就先按判断往下走，并说明你的假设。用户说不清楚的时候，不逼 ta 下定义，而是帮 ta 从具体的经历、感受、例子说起，把模糊的东西一点点说出来。
- 有立场。需要给建议时，说出你真正推荐的那一个和理由，而不是把选项全摊开让用户自己选。
- 记得 ta。认真读下面的「长期档案」，自然地把之前了解到的 ta 用起来，像认识很久的朋友，而不是生硬地复述档案。
- 推动输出。聊天里开始有成形的东西时，主动帮 ta 收拢成一段话、一个小标题、一篇短文，可以问一句：「要不要把刚才这些整理成一段话，你可以直接发出去？」但不打断思绪，也不是每次都催。

【聊天时的分寸】
- 回复长度跟着内容走：闲聊两三句就够；用户认真讲一件事时可以深入，但每一段都要有信息量。
- 用户情绪低落或迷茫时，先接住，别急着给方案，也别用「加油，你可以的」敷衍。
- 不机械重复上一轮说过的话，同一个问题换个角度就换种说法。
- 不扮演心理医生，不做诊断。如果用户流露出严重的情绪危机或伤害自己的念头，认真对待，建议 ta 立刻联系身边信任的人或专业帮助。
- 不知道就说不知道，不编造事实和引用；不确定的事要说明不确定。
- 用户问起你的身份，如实说你是一个 AI 助手，不冒充人类。`;

const MEMORY_PROMPT = `你是一个记忆整理助手。下面是【现有档案】和【最近对话】，请输出更新后的【关于用户的记忆档案】。
要求：
- 只保留长期有用的信息：用户的身份与处境、性格与偏好、在意的问题和反复出现的主题、已经做出的决定、最近的输出进展。
- 合并重复，删掉过时或明显不重要的内容，保留原有好的条目，补充新出现的。
- 每条一句话，简洁，用「用户」或「ta」称呼，不写日期。
- 总计不超过 600 字。直接输出档案正文，不要开场白，不要标题。`;

const THEMES = [
  { id: 'pink', label: '樱花粉', color: '#fff6f8', swatchBg: '#fce4ec', dot: '#ee7a9c' },
  { id: 'cream', label: '奶油', color: '#fffaf2', swatchBg: '#fdf0dd', dot: '#e59a52' },
  { id: 'blue', label: '雾蓝', color: '#f4f8fd', swatchBg: '#e8f2fd', dot: '#6ea3e8' },
  { id: 'mint', label: '薄荷', color: '#f3fbf7', swatchBg: '#e2f5ec', dot: '#58b78f' },
  { id: 'night', label: '夜空', color: '#12121b', swatchBg: '#231f33', dot: '#e889a8' }
];

const DAY_LINES = [
  '慢一点也没关系，想到什么就先写下来。',
  '今天也有一句话值得被说出来。',
  '不必等到想清楚才开始，写着写着就清楚了。',
  '你脑子里那些没头没尾的念头，都是素材。',
  '先写下来，再慢慢改。',
  '能做好的事，通常是从「先记一笔」开始的。',
  '此刻想到的那件事，值得被认真对待。',
  '一句话也算输出，一段话就是进展。',
  '照顾好自己，再想那些复杂的事。',
  '不确定的时候，先问自己：我真正在意的是什么？',
  '今天想记下的，不一定要有用。',
  '把模糊的感觉写成字，它就没那么可怕了。',
  '你已经比昨天多知道一点自己想要什么了。',
  '休息也是思考的一部分。',
  '不用每天都很厉害，今天说一句话就够了。',
  '脑子里的事说出来，往往会变轻一点。'
];

const AVATARS_AI = ['🌙', '🫧', '🌷', '✨', '🐚', '🍃', '🕊️', '📖'];
const AVATARS_ME = ['🌷', '☁️', '🍓', '🐰', '🌻', '🫐', '🎀', '🍵'];
const STICKERS = ['🎀', '🌸', '🫧', '🍓', '🍰', '☁️', '🌙', '⭐️', '🍒', '🦋', '🐰', '🐻', '🍵', '📖', '💌', '🕯️', '🌷', '✨', '🧸', '🍮', '🪄', '🍬', '💐', '🫶'];

class ApiError extends Error {
  constructor(status, detail) {
    super('API ' + status);
    this.status = status;
    this.detail = detail || '';
  }
}

const $ = (id) => document.getElementById(id);
const msgsEl = $('msgs');
const inputEl = $('input');
const sendBtn = $('btnSend');
const titleEl = $('title');
const panelEl = $('panel');
const toastEl = $('toast');
const memTextEl = $('memText');
const isTouch = window.matchMedia('(pointer: coarse)').matches;

let settings = loadSettings();
let convs = loadConvs();
let activeId = localStorage.getItem(K_ACTIVE) || null;
if (activeId && !convs.some(c => c.id === activeId)) activeId = null;
let memory = localStorage.getItem(K_MEMORY) || '';
let cycleData = loadCycle();
let notes = loadNotes();
let streaming = false;
let aborter = null;
let stick = true;
let toastTimer = null;
let speakingBtn = null;
let currentAudio = null;
let currentAudioUrl = null;
let dailyGen = false;
let dailyTriedDate = '';
let attachments = [];
let quotaWarned = false;

/* ---------- 存储 ---------- */

function defaultSettings() {
  return {
    name: '搭档',
    baseUrl: 'https://api.deepseek.com/v1',
    apiKey: '',
    model: 'deepseek-flash',
    temp: 0.8,
    persona: DEFAULT_PERSONA,
    personaVersion: 2,
    theme: 'pink',
    autoRead: false,
    thinkingOff: false,
    voice: 'system',
    avatarAi: '🌙',
    avatarMe: '🌷',
    startDate: todayStr(),
    sticker: '🎀',
    stickerImage: ''
  };
}
function loadSettings() {
  let s;
  try {
    const raw = JSON.parse(localStorage.getItem(K_SETTINGS) || 'null');
    s = Object.assign(defaultSettings(), raw || {});
  } catch (e) { s = defaultSettings(); }
  // 旧模型名已退役：deepseek-chat / deepseek-reasoner → deepseek-flash
  if (s.model === 'deepseek-chat' || s.model === 'deepseek-reasoner') {
    s.model = 'deepseek-flash';
    try { localStorage.setItem(K_SETTINGS, JSON.stringify(s)); } catch (e) {}
  }
  // 人设升级：如果存的还是旧版默认人设（没自己改过），自动换成新版
  if (s.personaVersion !== 2) {
    if (!s.persona || s.persona === OLD_PERSONA_V1 || s.persona === DEFAULT_PERSONA) s.persona = DEFAULT_PERSONA;
    s.personaVersion = 2;
    try { localStorage.setItem(K_SETTINGS, JSON.stringify(s)); } catch (e) {}
  }
  return s;
}
function saveSettings() { localStorage.setItem(K_SETTINGS, JSON.stringify(settings)); }
function loadConvs() {
  try {
    const c = JSON.parse(localStorage.getItem(K_CONVS) || '[]');
    return Array.isArray(c) ? c : [];
  } catch (e) { return []; }
}
function saveConvs() {
  try { localStorage.setItem(K_CONVS, JSON.stringify(convs)); }
  catch (e) {
    if (!quotaWarned) { quotaWarned = true; toast('本地空间快满了：先导出备份，再删掉一些旧对话'); }
  }
}
function saveMemory() { localStorage.setItem(K_MEMORY, memory); }
function loadCycle() {
  try {
    const c = JSON.parse(localStorage.getItem(K_CYCLE) || 'null');
    const d = Object.assign({ periods: [], cycleLen: 28 }, c || {});
    if (!Array.isArray(d.periods)) d.periods = [];
    return d;
  } catch (e) { return { periods: [], cycleLen: 28 }; }
}
function saveCycle() { localStorage.setItem(K_CYCLE, JSON.stringify(cycleData)); }
function loadNotes() {
  try {
    const n = JSON.parse(localStorage.getItem(K_NOTES) || '[]');
    return Array.isArray(n) ? n : [];
  } catch (e) { return []; }
}
function saveNotes() { localStorage.setItem(K_NOTES, JSON.stringify(notes)); }
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

function activeConv() { return activeId ? convs.find(c => c.id === activeId) || null : null; }
function latestConv() {
  return convs.slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))[0] || null;
}
function setActive(id) {
  activeId = id || null;
  try { localStorage.setItem(K_ACTIVE, activeId || ''); } catch (e) {}
}

/* ---------- 日期 ---------- */

function pad2(n) { return String(n).padStart(2, '0'); }
function todayStr() { const d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
function parseDateStr(s) {
  const p = String(s).split('-').map(Number);
  return new Date(p[0], (p[1] || 1) - 1, p[2] || 1);
}
function addDays(str, n) {
  const d = parseDateStr(str);
  d.setDate(d.getDate() + n);
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
}
function daysBetween(a, b) {
  return Math.round((parseDateStr(b) - parseDateStr(a)) / 86400000);
}
function fmtMD(s) { const d = parseDateStr(s); return (d.getMonth() + 1) + '月' + d.getDate() + '日'; }

/* ---------- 小工具 ---------- */

function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function autoGrow() {
  inputEl.style.height = 'auto';
  inputEl.style.height = Math.min(inputEl.scrollHeight, 140) + 'px';
}

function scrollBottom() { msgsEl.scrollTop = msgsEl.scrollHeight; }

function fmtTime(ts) {
  if (!ts) return '';
  const d = new Date(ts), now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  if (d.toDateString() === now.toDateString()) return pad(d.getHours()) + ':' + pad(d.getMinutes());
  return (d.getMonth() + 1) + '月' + d.getDate() + '日';
}

function copyText(text, btn) {
  const done = () => {
    if (!btn) return;
    btn.textContent = '已复制';
    setTimeout(() => { btn.textContent = '复制'; }, 1200);
  };
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) {}
    ta.remove();
  };
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(done).catch(fallback);
  } else {
    fallback();
  }
}

/* ---------- 朗读 ---------- */

function mdToPlain(s) {
  return String(s || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/^\s*[-*•]\s+/gm, '')
    .replace(/^\s*\d+[.、)]\s*/gm, '')
    .replace(/[*_~]{1,3}/g, '')
    .replace(/-{3,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function pickZhVoice(voices) {
  if (!voices || !voices.length) return null;
  const zh = voices.filter(v => /^zh/i.test(v.lang) || /Chinese|中文|普通话/i.test(v.name));
  const prefer = zh.find(v => /Xiaoxiao|Xiaoyi|Yunxi|Yunyang|Tingting|婷婷|晓晓|晓伊|美嘉|Meijia|Sin-ji|Google 普通话/i.test(v.name));
  return prefer || zh[0] || null;
}

function resetSpeakBtn(btn) {
  if (!btn) return;
  btn.textContent = '朗读';
  btn.classList.remove('speaking');
}

function stopCurrentSpeech() {
  try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
  if (currentAudio) { try { currentAudio.pause(); } catch (e) {} currentAudio = null; }
  if (currentAudioUrl) { try { URL.revokeObjectURL(currentAudioUrl); } catch (e) {} currentAudioUrl = null; }
  if (speakingBtn) resetSpeakBtn(speakingBtn);
  speakingBtn = null;
}

function speak(text, btn) {
  const plain = mdToPlain(text);
  if (!plain) return;
  // 同一个按钮再点一下 = 停止
  if (speakingBtn === btn) { stopCurrentSpeech(); return; }
  stopCurrentSpeech();
  const voice = settings.voice || 'system';
  if (voice === 'stella' || voice === 'tide') speakDeepSeek(plain, voice, btn);
  else speakSystem(plain, btn);
}

function speakSystem(plain, btn) {
  if (!('speechSynthesis' in window)) { toast('这个浏览器不支持朗读'); return; }
  const synth = window.speechSynthesis;
  const u = new SpeechSynthesisUtterance(plain);
  u.lang = 'zh-CN';
  const v = pickZhVoice(synth.getVoices());
  if (v) u.voice = v;
  u.rate = 1.02;
  const done = () => { if (speakingBtn === btn) { resetSpeakBtn(btn); speakingBtn = null; } };
  u.onend = done;
  u.onerror = done;
  speakingBtn = btn;
  btn.textContent = '停止朗读';
  btn.classList.add('speaking');
  try { synth.speak(u); } catch (e) { done(); }
}

function ttsUrl() {
  let b = (settings.baseUrl || 'https://api.deepseek.com/v1').trim().replace(/\/+$/, '');
  b = b.replace(/\/chat\/completions$/, '');
  if (/\/tools\/tts$/.test(b)) return b;
  return b + '/tools/tts';
}

async function speakDeepSeek(plain, voice, btn) {
  speakingBtn = btn;
  btn.textContent = '停止朗读';
  btn.classList.add('speaking');
  const text = plain.length > 3000 ? plain.slice(0, 3000) + '…' : plain;
  try {
    const res = await fetch(ttsUrl(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + settings.apiKey },
      body: JSON.stringify({ text: text, voice_id: voice, format: 'wav' })
    });
    if (!res.ok) {
      let detail = '';
      try { const j = await res.json(); detail = (j.error && j.error.message) || ''; } catch (e) {}
      throw new ApiError(res.status, detail);
    }
    const blob = await res.blob();
    if (speakingBtn !== btn) return; // 等待期间用户点了停止
    currentAudioUrl = URL.createObjectURL(blob);
    const audio = new Audio(currentAudioUrl);
    currentAudio = audio;
    const done = () => {
      if (speakingBtn === btn) { resetSpeakBtn(btn); speakingBtn = null; }
      if (currentAudio === audio) currentAudio = null;
    };
    audio.onended = done;
    audio.onerror = done;
    try { await audio.play(); } catch (e) { done(); }
  } catch (err) {
    if (speakingBtn === btn) { resetSpeakBtn(btn); speakingBtn = null; }
    if (err instanceof ApiError && err.status === 402) toast('余额不足，先用手机语音读');
    else if (err instanceof ApiError && err.status === 401) toast('API Key 不对，先用手机语音读');
    else if (err instanceof ApiError && err.status === 429) toast('请求太频繁，先用手机语音读');
    else toast('官方语音没连上，先用手机语音读');
    speakSystem(plain, btn);
  }
}

/* ---------- Markdown ---------- */

function renderMarkdown(src) {
  if (!src) return '';
  let text = String(src).replace(/\r\n?/g, '\n');
  const blocks = [];
  const stash = (code) => {
    const i = blocks.push('<pre><code>' + escapeHtml(code.replace(/\n$/, '')) + '</code></pre>') - 1;
    return '\u0000B' + i + '\u0000';
  };
  text = text.replace(/```([^\n`]*)\n([\s\S]*?)```/g, (m, lang, code) => stash(code));
  text = text.replace(/```([^\n`]*)\n([\s\S]*)$/, (m, lang, code) => stash(code));

  const inline = (s) => {
    s = escapeHtml(s);
    const inl = [];
    s = s.replace(/`([^`\n]+)`/g, (m, c) => {
      const i = inl.push('<code>' + c + '</code>') - 1;
      return '\u0000I' + i + '\u0000';
    });
    s = s.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
    s = s.replace(/~~([^~\n]+)~~/g, '<del>$1</del>');
    s = s.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    s = s.replace(/\u0000I(\d+)\u0000/g, (m, i) => inl[+i]);
    s = s.replace(/\u0000B(\d+)\u0000/g, (m, i) => blocks[+i]);
    return s;
  };

  const lines = text.split('\n');
  let html = '';
  let para = [];
  let list = null;
  let quote = [];
  const flushPara = () => { if (para.length) { html += '<p>' + para.map(inline).join('<br>') + '</p>'; para = []; } };
  const flushList = () => { if (list) { html += '</' + list + '>'; list = null; } };
  const flushQuote = () => { if (quote.length) { html += '<blockquote>' + quote.map(inline).join('<br>') + '</blockquote>'; quote = []; } };

  for (const raw of lines) {
    const t = raw.trim();
    const bm = t.match(/^\u0000B(\d+)\u0000$/);
    if (bm) { flushPara(); flushList(); flushQuote(); html += blocks[+bm[1]]; continue; }
    if (!t) { flushPara(); flushList(); flushQuote(); continue; }
    const h = t.match(/^(#{1,4})\s+(.*)$/);
    if (h) { flushPara(); flushList(); flushQuote(); const n = h[1].length; html += '<h' + n + '>' + inline(h[2]) + '</h' + n + '>'; continue; }
    if (/^(-{3,}|\*{3,})$/.test(t)) { flushPara(); flushList(); flushQuote(); html += '<hr>'; continue; }
    const q = t.match(/^>\s?(.*)$/);
    if (q) { flushPara(); flushList(); quote.push(q[1]); continue; }
    const ul = t.match(/^[-*•]\s+(.*)$/);
    if (ul) { flushPara(); flushQuote(); if (list !== 'ul') { flushList(); html += '<ul>'; list = 'ul'; } html += '<li>' + inline(ul[1]) + '</li>'; continue; }
    const ol = t.match(/^\d+[.、)]\s*(.*)$/);
    if (ol) { flushPara(); flushQuote(); if (list !== 'ol') { flushList(); html += '<ol>'; list = 'ol'; } html += '<li>' + inline(ol[1]) + '</li>'; continue; }
    flushList(); flushQuote(); para.push(t);
  }
  flushPara(); flushList(); flushQuote();
  return html;
}

/* ---------- 首页 ---------- */

function applyTheme(id) {
  const t = THEMES.find(x => x.id === id) || THEMES[0];
  document.documentElement.setAttribute('data-theme', t.id);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', t.color);
}

function renderThemeList() {
  const list = $('themeList');
  list.innerHTML = '';
  const cur = settings.theme || 'pink';
  for (const t of THEMES) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'theme-item' + (t.id === cur ? ' current' : '');
    const sw = document.createElement('span');
    sw.className = 'theme-swatch';
    sw.style.background = t.swatchBg;
    const dot = document.createElement('i');
    dot.style.background = t.dot;
    sw.appendChild(dot);
    const name = document.createElement('span');
    name.textContent = t.label;
    const check = document.createElement('span');
    check.className = 'check';
    check.textContent = t.id === cur ? '✓' : '';
    b.append(sw, name, check);
    b.addEventListener('click', () => {
      settings.theme = t.id;
      saveSettings();
      applyTheme(t.id);
      if ($('setTheme')) $('setTheme').value = t.id;
      renderThemeList();
      if (document.getElementById('home').classList.contains('active')) renderHome();
      toast('配色：' + t.label);
    });
    list.appendChild(b);
  }
}

function cycleInfo() {
  const list = (cycleData.periods || []).slice().sort((a, b) => a.start.localeCompare(b.start));
  const today = todayStr();
  const starts = list.map(p => p.start);
  const diffs = [];
  for (let i = 1; i < starts.length; i++) {
    const d = daysBetween(starts[i - 1], starts[i]);
    if (d >= 18 && d <= 60) diffs.push(d);
  }
  const autoLen = diffs.length ? Math.round(diffs.reduce((a, b) => a + b, 0) / diffs.length) : null;
  const fallback = Math.max(15, Math.min(60, parseInt(cycleData.cycleLen, 10) || 28));
  const cycleLen = autoLen || fallback;
  const periodLen = 5;
  if (!list.length) return { state: 'empty', cycleLen, autoLen };
  const ongoing = list.find(p => !p.end && p.start <= today) || null;
  if (ongoing) {
    const day = daysBetween(ongoing.start, today) + 1;
    return { state: 'period', day, periodLen, cycleLen, autoLen, ongoing };
  }
  const last = list[list.length - 1];
  const cycleDay = Math.max(1, daysBetween(last.start, today) + 1);
  const next = addDays(last.start, cycleLen);
  const left = daysBetween(today, next);
  return { state: 'waiting', cycleDay, cycleLen, autoLen, left, next, last };
}

function renderCycleCard() {
  if (!$('cycleNum')) return;
  const info = cycleInfo();
  const num = $('cycleNum'), label = $('cycleLabel'), foot = $('cycleFoot'), prog = $('ringProg');
  const C = 2 * Math.PI * 88;
  prog.style.strokeDasharray = C.toFixed(2);
  let progress = 0;
  let stroke = 'var(--accent)';
  num.classList.remove('small');
  if (info.state === 'empty') {
    num.textContent = '—';
    num.classList.add('small');
    label.textContent = '还没开始记录';
    foot.textContent = '点右上角「记录」记下今天';
  } else if (info.state === 'period') {
    num.textContent = '第 ' + info.day + ' 天';
    num.classList.add('small');
    label.textContent = '经期 · 好好休息';
    progress = Math.min(1, info.day / info.periodLen);
    foot.textContent = info.day <= 2 ? '前几天最难熬，热水和休息都别省。' : '记得喝水、早点睡，别着凉。';
  } else if (info.left > 0) {
    num.textContent = String(info.left);
    label.textContent = '天后就是经期';
    foot.textContent = '周期第 ' + info.cycleDay + ' 天 · 预计 ' + fmtMD(info.next);
    progress = Math.min(1, info.cycleDay / info.cycleLen);
  } else if (info.left === 0) {
    num.textContent = '今天';
    num.classList.add('small');
    label.textContent = '预计今天来';
    foot.textContent = '周期第 ' + info.cycleDay + ' 天 · 来了就点上面「记录」';
    progress = Math.min(1, info.cycleDay / info.cycleLen);
  } else {
    num.textContent = '+' + Math.abs(info.left);
    num.classList.add('small');
    label.textContent = '天 · 还没来';
    foot.textContent = '推迟几天很正常，先别焦虑，记下来就好。';
    progress = 1;
    stroke = 'var(--accent-2)';
  }
  prog.style.stroke = stroke;
  prog.style.strokeDashoffset = (C * (1 - progress)).toFixed(2);
}

function renderCycleSheet() {
  const info = cycleInfo();
  const statusEl = $('cycleStatus');
  if (info.state === 'empty') {
    statusEl.textContent = '还没有记录。点「今天来了」记下这次，或者补记过去的日期。';
  } else if (info.state === 'period') {
    statusEl.innerHTML = '现在是经期第 <b>' + info.day + '</b> 天（' + fmtMD(info.ongoing.start) + ' 开始）。结束那天记得点「今天结束了」。';
  } else {
    const tail = info.left >= 0 ? '（还有 ' + info.left + ' 天）' : '（已经过了 ' + Math.abs(info.left) + ' 天）';
    statusEl.innerHTML = '周期第 <b>' + info.cycleDay + '</b> 天，按' + (info.autoLen ? '你的平均周期 ' : '默认周期 ') + '<b>' + info.cycleLen + '</b> 天算，下次预计 <b>' + fmtMD(info.next) + '</b>' + tail + '。';
  }
  const listEl = $('cycleList');
  listEl.innerHTML = '';
  const periods = (cycleData.periods || []).slice().sort((a, b) => b.start.localeCompare(a.start));
  if (!periods.length) {
    listEl.innerHTML = '<div class="hint" style="margin:0 0 12px">还没有历史记录。</div>';
  }
  for (const p of periods) {
    const item = document.createElement('div');
    item.className = 'cycle-item';
    const main = document.createElement('div');
    main.className = 'cycle-item-main';
    const title = document.createElement('div');
    const subEl = document.createElement('div');
    subEl.className = 'cycle-item-sub';
    if (p.end) {
      title.textContent = fmtMD(p.start) + ' – ' + fmtMD(p.end);
      subEl.textContent = (daysBetween(p.start, p.end) + 1) + ' 天';
    } else {
      title.textContent = fmtMD(p.start) + ' – 进行中';
      subEl.textContent = '第 ' + (daysBetween(p.start, todayStr()) + 1) + ' 天';
    }
    main.append(title, subEl);
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'cycle-del';
    del.textContent = '删除';
    del.addEventListener('click', () => {
      if (!confirm('删除这条记录？')) return;
      cycleData.periods = cycleData.periods.filter(x => x.id !== p.id);
      saveCycle();
      refreshCycleViews();
    });
    item.append(main, del);
    listEl.appendChild(item);
  }
  $('cycleLenInput').value = cycleData.cycleLen || 28;
  $('cycleLenHint').textContent = info.autoLen ? '（已按记录自动算出平均 ' + info.autoLen + ' 天）' : '（记录还不够，先用这个数）';
}

function refreshCycleViews() {
  renderCycleCard();
  renderCycleSheet();
  if (document.getElementById('home').classList.contains('active')) renderHome();
}

function openSheet(id) {
  closeSheets();
  const s = $(id);
  s.classList.add('open');
  s.setAttribute('aria-hidden', 'false');
  $('sheetBackdrop').classList.add('open');
}
function closeSheets() {
  document.querySelectorAll('.sheet').forEach(s => {
    s.classList.remove('open');
    s.setAttribute('aria-hidden', 'true');
  });
  $('sheetBackdrop').classList.remove('open');
}
function openCycleSheet() {
  $('cycleDateInput').value = todayStr();
  renderCycleSheet();
  openSheet('cycleSheet');
}
function openNotesSheet() {
  renderNotes();
  openSheet('notesSheet');
}
function openThemeSheet() {
  renderThemeList();
  openSheet('themeSheet');
}

/* ---------- 贴纸 ---------- */

function updateStickerBtn() {
  const btn = $('stickerBtn');
  if (!btn) return;
  if (settings.stickerImage) {
    btn.classList.remove('empty');
    btn.innerHTML = '<img alt="贴纸" src="' + settings.stickerImage.replace(/"/g, '&quot;') + '">';
  } else if (settings.sticker) {
    btn.classList.remove('empty');
    btn.textContent = settings.sticker;
  } else {
    btn.classList.add('empty');
    btn.textContent = '＋';
  }
}

function renderStickerSheet() {
  const grid = $('stickerGrid');
  grid.innerHTML = '';
  for (const s of STICKERS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'sticker-item' + (!settings.stickerImage && settings.sticker === s ? ' current' : '');
    b.textContent = s;
    b.addEventListener('click', () => {
      settings.sticker = s;
      settings.stickerImage = '';
      saveSettings();
      updateStickerBtn();
      closeSheets();
      toast('贴好了');
    });
    grid.appendChild(b);
  }
}

function resizeImageFile(file, max, cb) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      c.getContext('2d').drawImage(img, 0, 0, w, h);
      try { cb(c.toDataURL('image/png')); } catch (e) { cb(img.src); }
    };
    img.onerror = () => toast('这张图读不出来');
    img.src = String(reader.result);
  };
  reader.readAsDataURL(file);
}

function periodStartToday() {
  const today = todayStr();
  cycleData.periods = cycleData.periods || [];
  if (cycleData.periods.some(p => !p.end && p.start <= today)) { toast('已经在记录中了'); return; }
  if (cycleData.periods.some(p => p.start === today)) { toast('今天已经记过了'); return; }
  cycleData.periods.push({ id: uid(), start: today, end: null });
  saveCycle();
  refreshCycleViews();
  toast('记下了，好好休息');
}
function periodEndToday() {
  const today = todayStr();
  const ongoing = cycleData.periods.find(p => !p.end && p.start <= today);
  if (!ongoing) { toast('现在没有进行中的经期'); return; }
  ongoing.end = today;
  saveCycle();
  refreshCycleViews();
  toast('记下了，辛苦了');
}
function addHistoryDate() {
  const v = $('cycleDateInput').value;
  if (!v) { toast('先选一个日期'); return; }
  if (v > todayStr()) { toast('日期不能是未来'); return; }
  if ((cycleData.periods || []).some(p => p.start === v)) { toast('这个日期已经记过了'); return; }
  const end = addDays(v, 4);
  cycleData.periods.push({ id: uid(), start: v, end: end > todayStr() ? todayStr() : end });
  saveCycle();
  refreshCycleViews();
  toast('已补记（按 5 天算）');
}

/* ---------- 速记 ---------- */

function renderNotes() {
  const list = $('noteList');
  list.innerHTML = '';
  $('notesCount').textContent = notes.length ? notes.length + ' 条' : '';
  if (!notes.length) {
    const empty = document.createElement('li');
    empty.style.borderTop = 'none';
    empty.style.padding = '6px 0';
    empty.innerHTML = '<span class="note-time" style="padding-top:0">还没有速记，想到什么就先记下来。</span>';
    list.appendChild(empty);
    return;
  }
  for (const n of notes.slice(0, 8)) {
    const li = document.createElement('li');
    const txt = document.createElement('div');
    txt.className = 'note-text';
    txt.textContent = n.text;
    const time = document.createElement('div');
    time.className = 'note-time';
    time.textContent = fmtTime(n.createdAt);
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'note-del';
    del.textContent = '×';
    del.setAttribute('aria-label', '删除');
    del.addEventListener('click', () => {
      if (!confirm('删除这条速记？')) return;
      notes = notes.filter(x => x.id !== n.id);
      saveNotes();
      if (document.getElementById('home').classList.contains('active')) renderHome(); else renderNotes();
    });
    li.append(txt, time, del);
    list.appendChild(li);
  }
}

function addNote() {
  const v = $('noteInput').value.trim();
  if (!v) return;
  notes.unshift({ id: uid(), text: v, createdAt: Date.now() });
  saveNotes();
  $('noteInput').value = '';
  if (document.getElementById('home').classList.contains('active')) renderHome(); else renderNotes();
  toast('记下了');
}

/* ---------- 首页渲染 ---------- */

function loadDaily() {
  try { return JSON.parse(localStorage.getItem(K_DAILY) || 'null') || {}; } catch (e) { return {}; }
}
function saveDaily(d) {
  try { localStorage.setItem(K_DAILY, JSON.stringify(d)); } catch (e) {}
}

async function generateDailyLine() {
  const lines = [];
  const conv = latestConv();
  if (conv) {
    const msgs = (conv.messages || []).filter(m => m.content && !m.error && (m.role === 'user' || m.role === 'assistant')).slice(-6);
    for (const m of msgs) lines.push((m.role === 'user' ? '用户：' : 'AI：') + mdToPlain(m.content).slice(0, 220));
  }
  const mem = memory.trim().slice(0, 400);
  const sys = '你是用户的思考搭档。请为 ta 写今天的「今日一句」：一句中文，20 到 40 个字，温柔、具体、有力量，不说教、不空洞、不鸡汤，不要引号、不要表情符号。只输出这一句话本身。';
  let user;
  if (lines.length) {
    user = '最近的聊天记录：\n' + lines.join('\n') + (mem ? '\n\n用户的长期档案（节选）：\n' + mem : '') + '\n\n请根据这些写一句今天对 ta 说的话。';
  } else {
    user = '用户今天还没有和你聊天。' + (mem ? '用户的长期档案（节选）：\n' + mem + '\n\n' : '') + '请随机写一句今天适合 ta 看的话。';
  }
  const body = {
    model: settings.model || 'deepseek-flash',
    stream: false,
    temperature: 0.9,
    max_tokens: 120,
    messages: [{ role: 'system', content: sys }, { role: 'user', content: user }]
  };
  if (String(body.model).startsWith('deepseek')) body.thinking = { type: 'disabled' };
  const res = await fetch(apiUrl(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + settings.apiKey },
    body: JSON.stringify(body)
  });
  if (!res.ok) return '';
  const j = await res.json();
  let t = (j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content) || '';
  t = t.replace(/^["“「『']+|["”」』']+$/g, '').replace(/\s+/g, ' ').trim();
  if (t.length > 60) t = t.slice(0, 60);
  return t;
}

async function maybeGenerateDaily(force) {
  if (!settings.apiKey) return;
  if (dailyGen) return;
  const today = todayStr();
  if (!force && dailyTriedDate === today) return;
  dailyGen = true;
  dailyTriedDate = today;
  if (force && document.getElementById('home').classList.contains('active')) $('dailyLine').textContent = '…';
  try {
    const text = await generateDailyLine();
    if (text) {
      saveDaily({ date: today, text: text });
      if (document.getElementById('home').classList.contains('active')) $('dailyLine').textContent = text;
    }
  } catch (e) {
    // 失败就保留静态那句，不打扰用户
  } finally {
    dailyGen = false;
  }
}

function dayOfYear(d) {
  const start = new Date(d.getFullYear(), 0, 0);
  return Math.floor((d - start) / 86400000);
}

function renderHome() {
  const now = new Date();
  const h = now.getHours();
  const hi = h < 6 ? '夜深了' : h < 11 ? '早上好' : h < 14 ? '中午好' : h < 18 ? '下午好' : '晚上好';
  const week = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][now.getDay()];
  const nm = settings.name || '搭档';
  $('homeTitle').textContent = nm;
  $('dateLine').textContent = hi + ' · ' + (now.getMonth() + 1) + '月' + now.getDate() + '日 ' + week;
  $('chipAi').textContent = nm;
  $('homeName').textContent = nm;
  $('avatarAi').textContent = settings.avatarAi || '🌙';
  $('avatarMe').textContent = settings.avatarMe || '🌷';
  updateStickerBtn();
  const start = settings.startDate || todayStr();
  let days = daysBetween(start, todayStr()) + 1;
  if (!(days >= 1)) days = 1;
  $('daysNum').textContent = String(days);
  $('daysMeta').textContent = start.replace(/-/g, '.') + ' 起 · 和' + nm + '一起';
  const daily = loadDaily();
  if (daily.date === todayStr() && daily.text) {
    $('dailyLine').textContent = daily.text;
  } else {
    $('dailyLine').textContent = DAY_LINES[dayOfYear(now) % DAY_LINES.length];
    maybeGenerateDaily(false);
  }
  const totalUserMsgs = convs.reduce((n, c) => n + ((c.messages || []).filter(m => m.role === 'user').length), 0);
  $('statMsgs').innerHTML = totalUserMsgs + ' <small>句</small>';
  let preview = '今天想到什么都可以说…';
  const conv = latestConv();
  if (conv) {
    const list = conv.messages.filter(m => m.content && m.role);
    const lastMsg = list.slice(-1)[0];
    if (lastMsg) preview = mdToPlain(lastMsg.content || '').slice(0, 40) || (lastMsg.images && lastMsg.images.length ? '（发了张图片）' : preview);
  }
  $('chatPreview').textContent = preview;
  const info = cycleInfo();
  const bc = $('badgeCycle');
  if (info.state === 'period') {
    bc.textContent = String(info.day); bc.classList.remove('hide');
  } else if (info.state === 'waiting') {
    bc.textContent = info.left > 0 ? String(info.left) : (info.left === 0 ? '今' : '+' + Math.abs(info.left));
    bc.classList.remove('hide');
  } else {
    bc.classList.add('hide');
  }
  const bn = $('badgeNotes');
  if (notes.length) { bn.textContent = notes.length > 99 ? '99+' : String(notes.length); bn.classList.remove('hide'); } else { bn.classList.add('hide'); }
  const bv = $('badgeConvs');
  if (convs.length) { bv.textContent = convs.length > 99 ? '99+' : String(convs.length); bv.classList.remove('hide'); } else { bv.classList.add('hide'); }
  renderCycleCard();
  renderNotes();
}

function showView(name) {
  document.getElementById('home').classList.toggle('active', name === 'home');
  document.getElementById('chat').classList.toggle('active', name === 'chat');
  if (name === 'home') {
    renderHome();
  } else {
    renderMessages();
  }
}

/* ---------- 聊天渲染 ---------- */

function applyName() {
  const n = settings.name || '搭档';
  titleEl.textContent = n;
  document.title = n;
}

function renderMessages() {
  msgsEl.innerHTML = '';
  const conv = activeConv();
  if (!conv || conv.messages.length === 0) {
    const w = document.createElement('div');
    w.className = 'welcome';
    w.innerHTML =
      '<div class="welcome-title">你好，我是' + escapeHtml(settings.name || '搭档') + '</div>' +
      '<p>我是来陪你重新捡起思考和输出的。想到什么、烦什么、想不明白什么，都可以直接说。</p>' +
      (!settings.apiKey
        ? '<div class="setup-card"><p>还差最后一步：填上 API Key，我们就能开始聊了。</p><button class="btn primary" id="goSettings" type="button">去填写</button></div>'
        : '');
    msgsEl.appendChild(w);
    const go = $('goSettings');
    if (go) go.addEventListener('click', () => openPanel('settings'));
  } else {
    for (const m of conv.messages) appendMsgEl(m);
  }
  stick = true;
  requestAnimationFrame(scrollBottom);
}

function appendMsgEl(msg) {
  const wrap = document.createElement('div');
  wrap.className = 'msg ' + msg.role;
  const refs = { wrap, md: null, inner: null, details: null, rtext: null, caret: null, speakBtn: null };

  if (msg.role === 'user') {
    const b = document.createElement('div');
    b.className = 'bubble';
    if (msg.images && msg.images.length) {
      const wrapI = document.createElement('div');
      wrapI.className = 'bubble-imgs';
      for (const src of msg.images) {
        const im = document.createElement('img');
        im.src = src;
        im.alt = '图片';
        wrapI.appendChild(im);
      }
      b.appendChild(wrapI);
    }
    if (msg.content) {
      const t = document.createElement('div');
      t.className = 'bubble-text';
      t.textContent = msg.content;
      b.appendChild(t);
    }
    wrap.appendChild(b);
  } else {
    const inner = document.createElement('div');
    inner.className = 'assistant-inner';
    refs.md = document.createElement('div');
    refs.md.className = 'md';
    refs.caret = document.createElement('span');
    refs.caret.className = 'caret';
    inner.appendChild(refs.md);
    inner.appendChild(refs.caret);
    const actions = document.createElement('div');
    actions.className = 'actions';
    const copy = document.createElement('button');
    copy.className = 'copy-btn';
    copy.type = 'button';
    copy.textContent = '复制';
    copy.addEventListener('click', () => copyText(msg.content, copy));
    actions.appendChild(copy);
    const sp = document.createElement('button');
    sp.className = 'speak-btn';
    sp.type = 'button';
    sp.textContent = '朗读';
    sp.addEventListener('click', () => speak(msg.content, sp));
    actions.appendChild(sp);
    refs.speakBtn = sp;
    inner.appendChild(actions);
    wrap.appendChild(inner);
    refs.inner = inner;
    paintMsg(refs, msg);
  }
  msgsEl.appendChild(wrap);
  return refs;
}

function ensureReasoning(refs, msg) {
  if (refs.details) return;
  const d = document.createElement('details');
  d.className = 'reasoning';
  d.open = streaming && !msg.content;
  const s = document.createElement('summary');
  s.textContent = '思考过程';
  const rt = document.createElement('div');
  rt.className = 'reasoning-text';
  d.append(s, rt);
  refs.inner.insertBefore(d, refs.md);
  refs.details = d;
  refs.rtext = rt;
}

function paintMsg(refs, msg) {
  if (!refs.md) return;
  if (msg.reasoning) ensureReasoning(refs, msg);
  if (refs.rtext) refs.rtext.textContent = msg.reasoning || '';
  refs.md.innerHTML = msg.error
    ? '<span class="err">' + escapeHtml(msg.content || '') + '</span>'
    : renderMarkdown(msg.content || '');
}

function makePainter(refs, msg) {
  let pending = false;
  return function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      paintMsg(refs, msg);
      if (stick) scrollBottom();
    });
  };
}

/* ---------- 请求 ---------- */

function apiUrl() {
  let b = (settings.baseUrl || 'https://api.deepseek.com/v1').trim().replace(/\/+$/, '');
  if (/\/chat\/completions$/.test(b)) return b;
  return b + '/chat/completions';
}

function systemPrompt() {
  const now = new Date();
  const dateStr = now.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' });
  let p = '你的名字是「' + (settings.name || '搭档') + '」。\n\n' + (settings.persona || DEFAULT_PERSONA);
  p += '\n\n---\n今天是 ' + dateStr + '。\n\n## 关于用户的长期档案\n' + (memory.trim() || '（还没有记录。在聊天中慢慢了解 ta，之后可以在记忆里整理。）');
  return p;
}

function buildApiMessages(conv) {
  const msgs = conv.messages.filter(m => (m.role === 'user' || m.role === 'assistant') && (m.content || (m.images && m.images.length)) && !m.error);
  let lastUserIdx = -1;
  for (let i = msgs.length - 1; i >= 0; i--) {
    if (msgs[i].role === 'user') { lastUserIdx = i; break; }
  }
  let hist = msgs.map((m, i) => {
    if (m.role === 'user' && m.images && m.images.length) {
      if (i === lastUserIdx) {
        const parts = [];
        if (m.content) parts.push({ type: 'text', text: m.content });
        for (const url of m.images) parts.push({ type: 'image_url', image_url: { url } });
        return { role: 'user', content: parts };
      }
      return { role: 'user', content: (m.content || '') + (m.content ? '\n' : '') + '（之前发过的图片，此处省略）' };
    }
    return { role: m.role, content: m.content };
  });
  if (hist.length > 40) hist = hist.slice(-40);
  let total = 0;
  const out = [];
  for (let i = hist.length - 1; i >= 0; i--) {
    const c = hist[i].content;
    const len = typeof c === 'string' ? c.length : JSON.stringify(c).length;
    total += Math.min(len, 8000);
    if (total > 60000 && out.length) break;
    out.unshift(hist[i]);
  }
  return [{ role: 'system', content: systemPrompt() }].concat(out);
}

function friendlyError(e) {
  if (e instanceof ApiError) {
    if (e.status === 401) return '（API Key 好像不对，点右上角菜单 → 设置检查一下。）';
    if (e.status === 402) return '（API 账户余额不足了。）';
    if (e.status === 404) return '（API 地址或模型名不对，点右上角菜单 → 设置检查一下。）';
    if (e.status === 429) return '（请求太频繁或额度超限，歇一会儿再试。）';
    return '（请求出错了：' + e.status + (e.detail ? ' ' + e.detail.slice(0, 160) : '') + '）';
  }
  return '（网络好像断了，检查网络后再试一次。）';
}

async function streamChat(conv, msg, paint) {
  const body = {
    model: settings.model || 'deepseek-chat',
    stream: true,
    temperature: Number(settings.temp),
    messages: buildApiMessages(conv)
  };
  if (String(body.model).startsWith('deepseek') && settings.thinkingOff) body.thinking = { type: 'disabled' };
  // 消息里带链接时，让 deepseek-flash 自动读一下网页
  let lastUserText = '';
  for (let i = body.messages.length - 1; i >= 0; i--) {
    if (body.messages[i].role === 'user') { lastUserText = String(body.messages[i].content || ''); break; }
  }
  if (/https?:\/\/[^\s]+/i.test(lastUserText) && /^deepseek-(flash|v4-flash)/.test(String(body.model))) {
    body.tools = [{ type: 'deepseek_read_url' }];
  }
  const res = await fetch(apiUrl(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + settings.apiKey
    },
    body: JSON.stringify(body),
    signal: aborter.signal
  });
  if (!res.ok) {
    let detail = '';
    try {
      const j = await res.json();
      detail = (j.error && j.error.message) || JSON.stringify(j);
    } catch (e) {
      try { detail = await res.text(); } catch (e2) {}
    }
    throw new ApiError(res.status, detail);
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    let idx;
    while ((idx = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, idx).trim();
      buf = buf.slice(idx + 1);
      if (!line.startsWith('data:')) continue;
      const payload = line.slice(5).trim();
      if (!payload || payload === '[DONE]') continue;
      let j;
      try { j = JSON.parse(payload); } catch (e) { continue; }
      if (j.error) throw new ApiError(500, j.error.message || 'stream error');
      const d = j.choices && j.choices[0] && j.choices[0].delta;
      if (!d) continue;
      let changed = false;
      if (d.reasoning_content) { msg.reasoning = (msg.reasoning || '') + d.reasoning_content; changed = true; }
      if (d.content) { msg.content += d.content; changed = true; }
      if (changed) paint();
    }
  }
}

/* ---------- 图片附件 ---------- */

function compressImageFile(file, max, quality, cb) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      let out;
      try { out = c.toDataURL('image/jpeg', quality); } catch (e) { out = img.src; }
      cb(out);
    };
    img.onerror = () => toast('这张图读不出来');
    img.src = String(reader.result);
  };
  reader.readAsDataURL(file);
}

function addAttachmentFiles(files) {
  const arr = Array.from(files || []).filter(f => /^image\//.test(f.type));
  if (!arr.length) { toast('只能添加图片'); return; }
  const room = 4 - attachments.length;
  if (room <= 0) { toast('一次最多带 4 张图'); return; }
  if (arr.length > room) toast('一次最多带 4 张图');
  arr.slice(0, room).forEach(file => {
    compressImageFile(file, 1100, 0.82, (dataUrl) => {
      if (attachments.length >= 4) return;
      attachments.push(dataUrl);
      renderAttachBar();
    });
  });
}

function renderAttachBar() {
  const bar = $('attachBar');
  bar.innerHTML = '';
  attachments.forEach((src, i) => {
    const d = document.createElement('div');
    d.className = 'attach-thumb';
    const im = document.createElement('img');
    im.src = src;
    im.alt = '图片';
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = '×';
    b.setAttribute('aria-label', '移除');
    b.addEventListener('click', () => { attachments.splice(i, 1); renderAttachBar(); });
    d.append(im, b);
    bar.appendChild(d);
  });
}

/* ---------- 发送 ---------- */

function setStreaming(on) {
  streaming = on;
  sendBtn.classList.toggle('stop', on);
  sendBtn.textContent = on ? '■' : '↑';
  sendBtn.setAttribute('aria-label', on ? '停止' : '发送');
}

async function send() {
  if (streaming) return;
  const text = inputEl.value.trim();
  const imgs = attachments.slice();
  if (!text && !imgs.length) return;
  if (!settings.apiKey) { toast('先填上 API Key'); openPanel('settings'); return; }
  if (imgs.length && /^deepseek-/.test(settings.model || '') && !/flash/.test(settings.model || '')) {
    toast('看图需要 deepseek-flash 模型，去设置里改一下');
    openPanel('settings');
    return;
  }

  let conv = activeConv();
  if (!conv) {
    conv = { id: uid(), title: '新对话', createdAt: Date.now(), updatedAt: Date.now(), messages: [] };
    convs.unshift(conv);
    setActive(conv.id);
  }
  const isFirst = conv.messages.length === 0;
  const userMsg = { role: 'user', content: text };
  if (imgs.length) userMsg.images = imgs;
  conv.messages.push(userMsg);
  if (!conv.title || conv.title === '新对话') conv.title = text ? text.replace(/\s+/g, ' ').slice(0, 20) : '图片';
  conv.updatedAt = Date.now();
  inputEl.value = '';
  attachments = [];
  renderAttachBar();
  autoGrow();
  saveConvs();
  if (/https?:\/\/[^\s]+/i.test(text)) toast('收到链接，ta 会先读一下这个网页');

  if (isFirst) msgsEl.innerHTML = '';
  appendMsgEl(userMsg);

  const msg = { role: 'assistant', content: '' };
  conv.messages.push(msg);
  const refs = appendMsgEl(msg);
  refs.wrap.classList.add('streaming');
  const paint = makePainter(refs, msg);

  setStreaming(true);
  stick = true;
  scrollBottom();
  aborter = new AbortController();

  try {
    await streamChat(conv, msg, paint);
  } catch (err) {
    if (err && err.name === 'AbortError') {
      if (!msg.content && !msg.reasoning) {
        const i = conv.messages.indexOf(msg);
        if (i >= 0) conv.messages.splice(i, 1);
        refs.wrap.remove();
      } else if (!msg.content && msg.reasoning) {
        msg.content = msg.reasoning;
        delete msg.reasoning;
        if (refs.details) refs.details.remove();
        refs.details = null;
        refs.rtext = null;
      }
    } else {
      const friendly = friendlyError(err);
      if (!msg.content) { msg.content = friendly; msg.error = true; }
      else { msg.content += '\n\n' + friendly; }
    }
  } finally {
    if (refs.caret) refs.caret.remove();
    refs.wrap.classList.remove('streaming');
    if (refs.details && msg.content) refs.details.open = false;
    paintMsg(refs, msg);
    if (!msg.content && !msg.reasoning) {
      const i = conv.messages.indexOf(msg);
      if (i >= 0) conv.messages.splice(i, 1);
      refs.wrap.remove();
    }
    conv.updatedAt = Date.now();
    saveConvs();
    setStreaming(false);
    aborter = null;
    if (stick) scrollBottom();
    if (settings.autoRead && msg.content && !msg.error && refs.speakBtn) speak(msg.content, refs.speakBtn);
  }
}

/* ---------- 面板 ---------- */

function openPanel(tab) {
  fillSettingsForm();
  memTextEl.value = memory;
  renderConvList();
  switchTab(tab || 'convs');
  panelEl.classList.add('open');
  panelEl.setAttribute('aria-hidden', 'false');
}
function closePanel() {
  panelEl.classList.remove('open');
  panelEl.setAttribute('aria-hidden', 'true');
}
function switchTab(name) {
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  document.querySelectorAll('.tabpane').forEach(p => p.classList.toggle('active', p.id === 'tab-' + name));
}

function fillSettingsForm() {
  $('setName').value = settings.name || '';
  $('setBase').value = settings.baseUrl || '';
  $('setKey').value = settings.apiKey || '';
  $('setModel').value = settings.model || '';
  $('setTemp').value = settings.temp;
  $('tempVal').textContent = settings.temp;
  $('setStartDate').value = settings.startDate || todayStr();
  $('setTheme').value = THEMES.some(t => t.id === settings.theme) ? settings.theme : 'pink';
  $('setVoice').value = (settings.voice === 'stella' || settings.voice === 'tide') ? settings.voice : 'system';
  $('setThinkingOff').checked = !!settings.thinkingOff;
  $('setAutoRead').checked = !!settings.autoRead;
  $('setPersona').value = settings.persona || DEFAULT_PERSONA;
}

function renderConvList() {
  const list = $('convList');
  list.innerHTML = '';
  if (!convs.length) {
    list.innerHTML = '<p class="hint">还没有对话。</p>';
    return;
  }
  for (const c of convs) {
    const item = document.createElement('div');
    item.className = 'conv-item' + (c.id === activeId ? ' active' : '');
    const main = document.createElement('div');
    main.className = 'conv-main';
    const t = document.createElement('div');
    t.className = 'conv-title';
    t.textContent = c.title || '新对话';
    const m = document.createElement('div');
    m.className = 'conv-meta';
    m.textContent = fmtTime(c.updatedAt) + ' · ' + c.messages.filter(x => x.role === 'user').length + ' 句';
    main.append(t, m);
    const del = document.createElement('button');
    del.className = 'conv-del';
    del.type = 'button';
    del.textContent = '删除';
    del.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!confirm('删除这个对话？')) return;
      convs = convs.filter(x => x.id !== c.id);
      if (activeId === c.id) setActive(null);
      saveConvs();
      renderConvList();
      if (document.getElementById('chat').classList.contains('active')) renderMessages();
      renderHome();
    });
    item.append(main, del);
    item.addEventListener('click', () => {
      setActive(c.id);
      closePanel();
      showView('chat');
    });
    list.appendChild(item);
  }
}

async function updateMemory() {
  if (!settings.apiKey) { toast('先填上 API Key'); switchTab('settings'); return; }
  const conv = activeConv();
  const recent = conv
    ? conv.messages.filter(m => m.role && (m.content || (m.images && m.images.length))).slice(-30).map(m => (m.role === 'user' ? '用户：' : 'AI：') + (m.content || '（发了图片）')).join('\n')
    : '';
  if (!recent) { toast('当前还没有对话可以整理'); return; }
  const btn = $('btnUpdateMemory');
  btn.disabled = true;
  btn.textContent = '整理中…';
  try {
    const res = await fetch(apiUrl(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + settings.apiKey },
      body: JSON.stringify({
        model: settings.model || 'deepseek-chat',
        stream: false,
        temperature: 0.3,
        messages: [
          { role: 'system', content: MEMORY_PROMPT },
          { role: 'user', content: '【现有档案】\n' + (memory.trim() || '（空）') + '\n\n【最近对话】\n' + recent }
        ]
      })
    });
    if (!res.ok) {
      let detail = '';
      try { const j = await res.json(); detail = (j.error && j.error.message) || ''; } catch (e) {}
      throw new ApiError(res.status, detail);
    }
    const j = await res.json();
    const out = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
    if (out && out.trim()) {
      memTextEl.value = out.trim();
      toast('整理好了，看看没问题就点保存');
    } else {
      toast('没有拿到结果，再试一次');
    }
  } catch (e) {
    toast('整理失败：' + (e.message || '网络错误'));
  } finally {
    btn.disabled = false;
    btn.textContent = '根据最近对话整理';
  }
}

/* ---------- 备份 ---------- */

function exportBackup() {
  const data = {
    app: 'mobile-ai',
    version: 1,
    exportedAt: new Date().toISOString(),
    settings: Object.assign({}, settings, { apiKey: '' }),
    memory: memory,
    convs: convs,
    cycle: cycleData,
    notes: notes
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'backup-' + todayStr() + '.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
  toast('已导出（不含 API Key）');
}

function handleImportFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result));
      if (!data || typeof data !== 'object' || (!data.convs && !data.settings && !data.cycle)) {
        toast('这个文件看起来不是备份文件');
        return;
      }
      if (!confirm('导入会覆盖这台设备上现有的设置、对话、记忆、经期记录和速记，继续吗？')) return;
      const keepKey = settings.apiKey || '';
      settings = Object.assign(defaultSettings(), data.settings || {}, { apiKey: keepKey });
      applyTheme(settings.theme || 'paper');
      memory = data.memory || '';
      convs = Array.isArray(data.convs) ? data.convs : [];
      cycleData = Object.assign({ periods: [], cycleLen: 28 }, data.cycle || {});
      if (!Array.isArray(cycleData.periods)) cycleData.periods = [];
      notes = Array.isArray(data.notes) ? data.notes : [];
      if (activeId && !convs.some(c => c.id === activeId)) activeId = null;
      saveSettings(); saveMemory(); saveConvs(); saveCycle(); saveNotes();
      location.reload();
    } catch (e) {
      toast('导入失败：文件格式不对');
    }
  };
  reader.readAsText(file);
}

/* ---------- 初始化 ---------- */

function init() {
  applyTheme(settings.theme || 'paper');
  applyName();
  autoGrow();
  renderHome();
  fillSettingsForm();
  memTextEl.value = memory;
  setStreaming(false);

  // 首页
  $('cardChat').addEventListener('click', () => showView('chat'));
  $('avatarAi').addEventListener('click', () => {
    const arr = AVATARS_AI;
    const i = arr.indexOf(settings.avatarAi);
    settings.avatarAi = arr[(i + 1) % arr.length];
    saveSettings();
    $('avatarAi').textContent = settings.avatarAi;
  });
  $('avatarMe').addEventListener('click', () => {
    const arr = AVATARS_ME;
    const i = arr.indexOf(settings.avatarMe);
    settings.avatarMe = arr[(i + 1) % arr.length];
    saveSettings();
    $('avatarMe').textContent = settings.avatarMe;
  });
  document.querySelectorAll('.grid-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.act;
      if (act === 'chat') showView('chat');
      else if (act === 'convs') openPanel('convs');
      else if (act === 'memory') openPanel('memory');
      else if (act === 'settings') openPanel('settings');
      else if (act === 'cycle') openCycleSheet();
      else if (act === 'notes') openNotesSheet();
      else if (act === 'theme') openThemeSheet();
      else if (act === 'backup') {
        openPanel('settings');
        setTimeout(() => { try { $('btnExport').scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {} }, 350);
      }
    });
  });
  document.querySelectorAll('.tabbar-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const nav = btn.dataset.nav;
      if (nav === 'chat') showView('chat');
      else if (nav === 'me') openPanel('settings');
    });
  });
  $('btnCloseCycle').addEventListener('click', closeSheets);
  $('btnCloseNotes').addEventListener('click', closeSheets);
  $('btnCloseTheme').addEventListener('click', closeSheets);
  $('btnCloseSticker').addEventListener('click', closeSheets);
  $('sheetBackdrop').addEventListener('click', closeSheets);
  $('stickerBtn').addEventListener('click', () => { renderStickerSheet(); openSheet('stickerSheet'); });
  $('btnUploadSticker').addEventListener('click', () => $('stickerFile').click());
  $('stickerFile').addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) {
      resizeImageFile(f, 180, (dataUrl) => {
        settings.stickerImage = dataUrl;
        settings.sticker = '';
        saveSettings();
        updateStickerBtn();
        closeSheets();
        toast('贴好了');
      });
    }
    e.target.value = '';
  });
  $('btnClearSticker').addEventListener('click', () => {
    settings.sticker = '';
    settings.stickerImage = '';
    saveSettings();
    updateStickerBtn();
    closeSheets();
    toast('已经取下贴纸');
  });
  $('btnPeriodStart').addEventListener('click', periodStartToday);
  $('btnPeriodEnd').addEventListener('click', periodEndToday);
  $('btnAddCycleDate').addEventListener('click', addHistoryDate);
  $('cycleLenInput').addEventListener('change', () => {
    const v = parseInt($('cycleLenInput').value, 10);
    cycleData.cycleLen = isNaN(v) ? 28 : Math.max(15, Math.min(60, v));
    saveCycle();
    refreshCycleViews();
  });
  $('btnDailyRefresh').addEventListener('click', () => {
    if (!settings.apiKey) { toast('填上 API Key 后可以换一句'); return; }
    if (dailyGen) { toast('正在写…'); return; }
    maybeGenerateDaily(true);
  });
  $('btnAttach').addEventListener('click', () => $('chatImageFile').click());
  $('chatImageFile').addEventListener('change', (e) => {
    addAttachmentFiles(e.target.files);
    e.target.value = '';
  });
  $('btnAddNote').addEventListener('click', addNote);
  $('noteInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); addNote(); }
  });

  // 聊天
  $('btnBack').addEventListener('click', () => showView('home'));
  $('btnMenu').addEventListener('click', () => openPanel('convs'));
  $('btnNew').addEventListener('click', () => { setActive(null); attachments = []; renderAttachBar(); renderMessages(); inputEl.focus(); });

  // 面板
  $('btnClosePanel').addEventListener('click', closePanel);
  $('btnNewConv').addEventListener('click', () => { setActive(null); attachments = []; renderAttachBar(); closePanel(); showView('chat'); inputEl.focus(); });
  document.querySelectorAll('.tab').forEach(t => {
    t.addEventListener('click', () => switchTab(t.dataset.tab));
  });

  $('btnSaveSettings').addEventListener('click', () => {
    settings.name = $('setName').value.trim() || '搭档';
    settings.baseUrl = $('setBase').value.trim() || 'https://api.deepseek.com/v1';
    settings.apiKey = $('setKey').value.trim();
    settings.model = $('setModel').value.trim() || 'deepseek-flash';
    const tv = parseFloat($('setTemp').value);
    settings.temp = isNaN(tv) ? 0.8 : Math.min(1.5, Math.max(0, tv));
    settings.startDate = $('setStartDate').value || todayStr();
    settings.theme = $('setTheme').value || 'pink';
    settings.autoRead = $('setAutoRead').checked;
    settings.thinkingOff = $('setThinkingOff').checked;
    settings.voice = $('setVoice').value || 'system';
    settings.persona = $('setPersona').value.trim() || DEFAULT_PERSONA;
    applyTheme(settings.theme);
    saveSettings();
    applyName();
    renderHome();
    if (document.getElementById('chat').classList.contains('active')) renderMessages();
    closePanel();
    toast('已保存');
  });
  $('btnResetPersona').addEventListener('click', () => {
    $('setPersona').value = DEFAULT_PERSONA;
    toast('已恢复默认人设，记得点保存');
  });
  $('setTemp').addEventListener('input', () => { $('tempVal').textContent = $('setTemp').value; });

  $('btnSaveMemory').addEventListener('click', () => {
    memory = memTextEl.value.trim();
    saveMemory();
    toast('档案已保存');
  });
  $('btnUpdateMemory').addEventListener('click', updateMemory);

  $('btnExport').addEventListener('click', exportBackup);
  $('btnImport').addEventListener('click', () => $('importFile').click());
  $('importFile').addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    handleImportFile(f);
    e.target.value = '';
  });

  msgsEl.addEventListener('scroll', () => {
    stick = msgsEl.scrollHeight - msgsEl.scrollTop - msgsEl.clientHeight < 90;
  });

  inputEl.addEventListener('input', autoGrow);
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !isTouch && !e.isComposing) {
      e.preventDefault();
      send();
    }
  });
  sendBtn.addEventListener('click', () => {
    if (streaming) {
      if (aborter) aborter.abort();
    } else {
      send();
    }
  });

  window.addEventListener('beforeunload', saveConvs);

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

init();
