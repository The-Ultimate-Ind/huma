import { UI_TEXT } from './data/i18n.js';
import { GLOSSARY_TERMS, GLOSSARY_MAP, renderRichText, escapeHtml } from './data/glossary.js';
import { UNITS_BASE, PLAYGROUND_STARTERS, DAILY_FIX_CHALLENGES, BADGES_DEF, getUnitForPersona } from './data/curriculum.js';
import { renderHumi, renderChestSvg, renderBadgeIcon, playSound, launchConfetti } from './components/mascot.js';

const STORAGE_KEY = 'huma_state_v3';

const DEFAULT_STATE = {
  view: 'landing', // 'landing' | 'onboarding' | 'app'
  hasProfile: false,
  onboardingStep: 1,
  tab: 'learn', // 'learn' | 'playground' | 'quests' | 'glossary' | 'profile'
  name: '',
  persona: 'student',
  customGoal: '',
  level: 'beginner',
  lang: 'en',
  theme: 'light',
  sound: true,
  xp: 0,
  streak: 1,
  lastActiveDate: '',
  hearts: 5,
  completedNodes: [],
  seenUnitIntros: [],
  completedUnitsCelebrated: [],
  dailyFixesWon: 0,
  lastDailyFixDate: '',
  nextDailyPuzzleIdx: 0,
  openedChests: [],
  customUnits: [],
  promptPocket: [],
  bossScores: {},
  glossaryTaps: [],
  switchedLang: false
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('huma_state_v2');
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return { ...structuredClone(DEFAULT_STATE), ...parsed };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let state = loadState();
let activePopoverTermId = null;

// Ephemeral UI state
let lessonSession = null;
let dailyFixSession = null;
let dailyFixTimerId = null;
let unitCompleteModal = null;
let unitGenState = { loading: false, error: null };
let playgroundState = {
  goal: '',
  prompt: '',
  loading: false,
  prevScore: null,
  result: null,
  error: null,
  fixingChecklist: false,
  showReplyCompare: false,
  polishing: false,
  polishNote: '',
  followupInput: '',
  followupLoading: false,
  followups: []
};
let heroState = {
  mode: 'flip', // 'flip' | 'live'
  scenIdx: 0,
  switches: ['s1'],
  humiMoodIdx: 0,
  liveInput: '',
  liveLoading: false,
  liveResult: null
};
let unitPrefetchState = { key: '', unit: null, inFlight: false };

const HERO_SCENARIOS = [
  {
    key: 'scenEmail',
    en: {
      basePrompt: 'Write email to professor for sick leave.',
      baseReply: 'Dear Esteemed Professor, I hope this finds you in splendid health. I formally request leave...',
      switches: [
        { id: 's1', label: '+ Who I Am', add: 'I am a Bio 101 sophomore with a fever today.', reply: 'Dear Professor, I am in your Bio 101 class and woke up with a fever today...' },
        { id: 's2', label: '+ Natural Tone', add: 'Keep the tone warm, calm, and natural—no stiff clichés.', reply: 'Hi Professor Lee, I am in Bio 101 and woke up with a fever today, so I need to rest...' },
        { id: 's3', label: '+ 3-Line Limit', add: 'Max 3 sentences; mention I will get notes from a classmate.', reply: 'Hi Professor Lee — I am in your 2 PM Bio 101 class and woke up with a fever today. I already asked a classmate for notes and will turn in Friday’s work on time. Thank you!' }
      ]
    },
    zh: {
      basePrompt: '写邮件给教授请病假。',
      baseReply: '尊敬的教授阁下：见信如晤，祈愿安康。特此呈函恳请准假……',
      switches: [
        { id: 's1', label: '+ 说明我是谁', add: '我是生物 101 课大二学生，今天发烧。', reply: '尊敬的老师：我是生物 101 课大二学生，今天突发发烧无法上课……' },
        { id: 's2', label: '+ 语气自然', add: '语气真诚平实，不要空洞套话。', reply: '老师您好，我是生物 101 课的同学，早起发烧需要请假休息一天……' },
        { id: 's3', label: '+ 限 3 句话', add: '控制在 3 句话内，说明会找同学补笔记。', reply: '老师您好，我是今天生物课的同学，早起突发发烧需要请假一天。课堂笔记我已拜托同学帮忙整理，作业也会按时交，谢谢老师体谅！' }
      ]
    }
  },
  {
    key: 'scenNotes',
    en: {
      basePrompt: 'Summarize these group chat notes.',
      baseReply: 'Everyone discussed slides, snacks, room booking, and timing in a long paragraph...',
      switches: [
        { id: 's1', label: '+ Table Shape', add: 'Organize into a table: Task | Person | Due Date.', reply: 'Task | Person | Due Date -> Slides | Maya | Thu | Room | ? | Fri' },
        { id: 's2', label: '+ Bold Urgent', add: 'Bold anything due within 24 hours.', reply: 'Task | Person | Due Date -> **Finish Slides** | Maya | **Tomorrow**' },
        { id: 's3', label: '+ [Needs Check]', add: 'Mark missing names as [Needs Check]—never guess.', reply: '• **Finish Slides** | Maya | **Tomorrow**\n• Book Room | **[Needs Check]** | Friday' }
      ]
    },
    zh: {
      basePrompt: '总结这段小组群聊记录。',
      baseReply: '大家在群里讨论了做PPT、订场地和时间安排等很多内容……',
      switches: [
        { id: 's1', label: '+ 选表格形状', add: '整理成三列表格：任务 | 负责人 | 截止时间。', reply: '任务 | 负责人 | 截止时间 -> PPT | 小雅 | 周四 | 订教室 | ？ | 周五' },
        { id: 's2', label: '+ 标粗急事', add: '把 24 小时内到期的急事加粗。', reply: '任务 | 负责人 | 截止时间 -> **完成PPT** | 小雅 | **明天**' },
        { id: 's3', label: '+ 禁瞎猜', add: '没定负责人的标为【待确认】。', reply: '• **完成PPT** | 小雅 | **明天**\n• 预约教室 | **【待确认】** | 周五' }
      ]
    }
  },
  {
    key: 'scenLearn',
    en: {
      basePrompt: 'Explain inflation.',
      baseReply: 'Inflation is a sustained macroeconomic rise in general CPI price levels...',
      switches: [
        { id: 's1', label: '+ Plain Words', add: 'Explain like I am totally new to finance.', reply: 'Inflation means the same ¥20 buys a little less each year as prices rise.' },
        { id: 's2', label: '+ Milk-Tea Story', add: 'Use a 2-sentence story about buying milk tea.', reply: 'Last year ¥20 bought a large milk tea with toppings; this year it only buys a plain medium cup!' },
        { id: 's3', label: '+ 1 Quick Quiz', add: 'End with 1 fun check question and wait for my answer.', reply: 'Last year ¥20 = large milk tea; today = medium. Quick quiz: did your ¥20 buying power go up or down? (Your turn!)' }
      ]
    },
    zh: {
      basePrompt: '解释通货膨胀。',
      baseReply: '通货膨胀是指货币供给大于实际需求导致消费物价指数持续上涨的宏观现象……',
      switches: [
        { id: 's1', label: '+ 大白话', add: '把我当零金融基础的朋友讲明白。', reply: '通货膨胀就是：同样一张 20 块钱，今年能买到的东西比去年少了一点。' },
        { id: 's2', label: '+ 奶茶故事', add: '用两句话买奶茶的故事打比方。', reply: '去年 20 块能买大杯满料奶茶，今年同样的 20 块只够买中杯纯茶啦！' },
        { id: 's3', label: '+ 互动小题', add: '结尾留 1 道小题考我，先别给答案。', reply: '去年 20 块买大杯，今年买中杯。小考题：手里的 20 块购买力变强还是变弱了？（等你回答！）' }
      ]
    }
  }
];
let glossaryFilter = { query: '', category: 'all', limit: 12 };
let glossaryAskState = { query: '', loading: false, result: null, error: null };
let glossaryDeepDive = {}; // termId -> { loading, example, tip }
let copyFeedbackId = '';
let activeMicTarget = null; // 'boss' | 'playground' | 'glossary' | null
let activeRecognition = null;

function getTodayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function markDailyActivity() {
  const today = getTodayStr();
  if (state.lastActiveDate === today) return;
  if (state.lastActiveDate) {
    const prev = new Date(`${state.lastActiveDate}T00:00:00`);
    const cur = new Date(`${today}T00:00:00`);
    const diffDays = Math.round((cur - prev) / 86400000);
    if (diffDays === 1) state.streak = (state.streak || 1) + 1;
    else if (diffDays > 1) state.streak = 1;
  } else {
    state.streak = Math.max(1, state.streak || 1);
  }
  state.lastActiveDate = today;
}

function restoreHeart(amount = 1) {
  state.hearts = Math.min(5, (state.hearts || 1) + amount);
}

function stopDailyTimer() {
  if (dailyFixTimerId) {
    clearInterval(dailyFixTimerId);
    dailyFixTimerId = null;
  }
}

function startDailyTimer() {
  stopDailyTimer();
  dailyFixTimerId = setInterval(() => {
    if (!dailyFixSession || dailyFixSession.checked || dailyFixSession.timedOut) {
      stopDailyTimer();
      return;
    }
    dailyFixSession.secondsLeft = Math.max(0, dailyFixSession.secondsLeft - 1);
    const timerEl = document.getElementById('daily-timer-pill');
    if (timerEl) {
      const txt = t();
      timerEl.textContent = `⏱ ${txt.lesson.dailyTimeLeft.replace('{s}', dailyFixSession.secondsLeft)}`;
      if (dailyFixSession.secondsLeft <= 12) timerEl.classList.add('urgent');
    }
    if (dailyFixSession.secondsLeft <= 0) {
      dailyFixSession.timedOut = true;
      stopDailyTimer();
      playSound('wrong', state.sound);
      render();
    }
  }, 1000);
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light');
  document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
}

function t() {
  return UI_TEXT[state.lang] || UI_TEXT.en;
}

function stripRichTokens(text) {
  return String(text || '').replace(/\[\[([a-z0-9-]+)\|([^\]]+)\]\]/gi, '$2');
}

function getAllUnits() {
  return [...UNITS_BASE, ...(state.customUnits || [])];
}

function getAllNodeIds() {
  return getAllUnits().flatMap((u) => [u.nodes.n1.id, u.nodes.n2.id, u.nodes.n3.id]);
}

function getNextRecommendedNodeId() {
  const all = getAllNodeIds();
  return all.find((id) => !state.completedNodes.includes(id)) || all[0];
}

// Live Typing Signal Analyzer for the Typing Coach Meter + Real-Time Privacy Shield
function analyzePromptLive(text) {
  const p = (text || '').trim().toLowerCase();
  const who = /(\bi am\b|\bi'm\b|\bas a\b|student|worker|friend|boss|client|mentor|professor|colleague|我是|作为|学生|同事|客户|朋友|老师|教授)/i.test(p);
  const ask = /\b(write|draft|rewrite|help|make|create|explain|teach|summarize|list|compare|check|review|plan|brainstorm|turn|translate|act as|organize)\b|(帮我|请写|写一|改写|整理|总结|解释|教我|对比|排查|检查|扮演|列出|生成|起草)/i.test(p);
  const tone = /(tone|warm|casual|polite|friendly|natural|calm|simple|plain|avoid|without|no clich|语气|口吻|礼貌|自然|温和|大白话|不要|禁用)/i.test(p);
  const limits = /(word|sentence|table|bullet|list|step|under|max|verify|check|privacy|\[|字|句话|表格|清单|步骤|核实|脱敏|待确认|【)/i.test(p);
  const hasPii = /(\b\d{15,19}\b|\b1[3-9]\d{9}\b|\b\d{3}-\d{2}-\d{4}\b|\b(password|passcode|cvv)\s*[:=is]|\b(id|passport|bank card|credit card)\s*(number|no|#|:)?\s*[a-z0-9]{6,}|(身份证|银行卡|密码)\s*[:：]?\s*\d{6,})/i.test(p);
  const count = [who, ask, tone, limits].filter(Boolean).length;
  return { who, ask, tone, limits, hasPii, count };
}

function renderTypingMeterHtml(text) {
  const txt = t();
  const s = analyzePromptLive(text);
  const mood = s.hasPii ? 'oops' : s.count >= 3 ? 'celebrate' : s.count >= 1 ? 'happy' : 'thinking';
  const hint = s.count >= 3 ? txt.typingMeter.hintHigh : s.count >= 1 ? txt.typingMeter.hintMid : txt.typingMeter.hintLow;
  return `
    <div class="typing-meter">
      <div style="display:flex;align-items:center;gap:10px;">
        ${renderHumi(mood, 38)}
        <div style="font-size:12.5px;font-weight:700;color:var(--text-secondary);line-height:1.4;">${escapeHtml(hint)}</div>
      </div>
      <div class="meter-pills">
        <span class="meter-pill ${s.who ? 'lit' : ''}">${s.who ? '✓ ' : ''}${txt.typingMeter.who}</span>
        <span class="meter-pill ${s.ask ? 'lit' : ''}">${s.ask ? '✓ ' : ''}${txt.typingMeter.ask}</span>
        <span class="meter-pill ${s.tone ? 'lit' : ''}">${s.tone ? '✓ ' : ''}${txt.typingMeter.tone}</span>
        <span class="meter-pill ${s.limits ? 'lit' : ''}">${s.limits ? '✓ ' : ''}${txt.typingMeter.limits}</span>
      </div>
      ${s.hasPii ? `<div class="privacy-shield-alert">🛡️ <span>${escapeHtml(txt.typingMeter.privacyWarn)}</span></div>` : ''}
    </div>
  `;
}

function refreshTypingMeter(targetElId, text) {
  const el = document.getElementById(targetElId);
  if (el) el.innerHTML = renderTypingMeterHtml(text);
}

// Navigation SVG Icons
function navIcon(name) {
  const icons = {
    learn: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5Z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
    playground: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
    quests: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    glossary: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    profile: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>`
  };
  return icons[name] || '';
}

function renderMicButton(targetKey) {
  const txt = t();
  const listening = activeMicTarget === targetKey;
  return `
    <button type="button" class="mic-btn ${listening ? 'listening' : ''}" data-action="toggle-mic" data-target="${targetKey}">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
      <span>${listening ? txt.lesson.micListening : txt.lesson.micStart}</span>
    </button>
  `;
}

function renderTopSwitches() {
  const themeLabel = state.theme === 'dark' ? '☀️' : '🌙';
  const langLabel = state.lang === 'en' ? '中文' : 'EN';
  return `
    <div class="toolbar-actions">
      <button type="button" class="btn-ghost" data-action="toggle-lang">${langLabel}</button>
      <button type="button" class="btn-ghost" data-action="toggle-theme" aria-label="Toggle theme">${themeLabel} ${state.theme === 'dark' ? 'Light' : 'Dark'}</button>
    </div>
  `;
}

// ============================================================================
// 1. LIVELY INTERACTIVE CONSUMER LANDING PAGE
// ============================================================================
function renderLanding() {
  const txt = t();
  const moods = ['wave', 'celebrate', 'happy', 'teach'];
  const greetings =
    state.lang === 'zh'
      ? [
          '嗨！我是 Humi —— 拨动下面的开关，看看 [[prompt|提示词]] 变清楚有多简单！',
          '小秘密：加上 [[context|我是谁]] 和 [[tone|说话语气]]，AI 立刻告别机器腔！',
          '随时点击带虚线的词，我都会用生活小故事讲给你听！',
          '也可以切到右侧“亲自测一句”，2 秒看我现场打分！'
        ]
      : [
          'Hi! I’m Humi — flip the switches below to watch a weak [[prompt|message]] transform live!',
          'Secret tip: add [[context|Who You Are]] + [[tone|Mood]], and AI drops the robot voice right away!',
          'Tap any dotted word anytime for a plain-English story!',
          'Or switch to "Try Your Own Live" to test any sentence in 2 seconds!'
        ];

  const curMood = moods[heroState.humiMoodIdx % moods.length];
  const curGreeting = greetings[heroState.humiMoodIdx % greetings.length];

  const scenObj = HERO_SCENARIOS[heroState.scenIdx % HERO_SCENARIOS.length];
  const scen = scenObj[state.lang] || scenObj.en;
  const activeSw = scen.switches.filter((s) => heroState.switches.includes(s.id));
  const scores = [28, 58, 78, 94];
  const curScore = scores[Math.min(3, activeSw.length)];
  const scoreCls = curScore >= 80 ? 'hero-score-high' : curScore >= 55 ? 'hero-score-mid' : 'hero-score-low';

  const builtPromptHtml =
    activeSw.length === 0
      ? escapeHtml(scen.basePrompt)
      : `${escapeHtml(scen.basePrompt)} ${activeSw.map((s) => `<span class="upgraded-highlight">${escapeHtml(s.add)}</span>`).join(' ')}`;
  const builtReply = activeSw.length === 0 ? scen.baseReply : activeSw[activeSw.length - 1].reply;

  const continueBtn = state.hasProfile
    ? `<button type="button" class="btn-chunky btn-secondary" data-action="continue-learning">${txt.landing.ctaContinue}</button>`
    : '';

  let heroInteractiveBody = '';
  if (heroState.mode === 'flip') {
    heroInteractiveBody = `
      <div class="hero-scen-pills">
        ${HERO_SCENARIOS.map(
          (sc, idx) => `
          <button type="button" class="hero-scen-pill ${heroState.scenIdx === idx ? 'active' : ''}" data-action="hero-scen" data-idx="${idx}">
            ${escapeHtml(txt.landing[sc.key])}
          </button>
        `
        ).join('')}
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
        <div class="live-switch-grid" style="margin:0;">
          ${scen.switches
            .map(
              (sw) => `
              <button type="button" class="switch-chip ${heroState.switches.includes(sw.id) ? 'active' : ''}" style="padding:6px 12px;font-size:12px;" data-action="hero-toggle-sw" data-id="${sw.id}">
                ${heroState.switches.includes(sw.id) ? '✓ ' : ''}${escapeHtml(sw.label)}
              </button>
            `
            )
            .join('')}
        </div>
        <span class="hero-score-chip ${scoreCls}">${txt.landing.scoreBadge}: ${curScore}/100</span>
      </div>

      <div class="ba-box" style="margin-bottom:10px;padding:12px 14px;font-size:13.5px;">
        <div style="font-size:11px;font-weight:800;color:var(--blue);margin-bottom:4px;text-transform:uppercase;">${txt.lesson.livePromptLabel}</div>
        <div>${builtPromptHtml}</div>
      </div>

      <div class="ba-box ${curScore >= 75 ? 'after' : 'before'}" style="padding:12px 14px;font-size:13.5px;">
        <div style="font-size:11px;font-weight:800;color:${curScore >= 75 ? 'var(--emerald-dark)' : 'var(--rose)'};margin-bottom:4px;text-transform:uppercase;">${txt.lesson.liveReplyLabel}</div>
        <div style="white-space:pre-line;">${escapeHtml(builtReply)}</div>
      </div>
    `;
  } else {
    const lr = heroState.liveResult;
    const lrCls = lr ? (lr.score >= 75 ? 'hero-score-high' : lr.score >= 50 ? 'hero-score-mid' : 'hero-score-low') : '';
    heroInteractiveBody = `
      <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
        <input id="hero-live-input" class="form-control" style="flex:1;min-width:190px;" type="text" maxlength="240"
          value="${escapeHtml(heroState.liveInput)}"
          placeholder="${escapeHtml(txt.landing.liveInputPlaceholder)}" />
        <button type="button" class="btn-chunky btn-primary" style="padding:10px 16px;font-size:13.5px;" data-action="run-hero-live" ${heroState.liveLoading ? 'disabled' : ''}>
          ${heroState.liveLoading ? txt.landing.liveTestingBtn : txt.landing.liveTestBtn}
        </button>
      </div>
      ${
        lr
          ? `
          <div style="margin-top:12px;animation:popIn 0.22s ease-out;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
              <span class="hero-score-chip ${lrCls}">${txt.landing.scoreBadge}: ${lr.score}/100</span>
              <span style="font-size:12.5px;font-weight:700;color:var(--text-secondary);flex:1;text-align:right;">${escapeHtml(lr.tip)}</span>
            </div>
            <div class="ba-box after" style="padding:12px 14px;font-size:13px;">
              <div style="font-size:11px;font-weight:800;color:var(--emerald-dark);margin-bottom:4px;text-transform:uppercase;">✨ ${txt.landing.liveUpgradeLabel}</div>
              <div>${escapeHtml(lr.upgradedPrompt)}</div>
            </div>
          </div>
        `
          : ''
      }
    `;
  }

  return `
    <div class="landing-wrap">
      <div class="landing-orb landing-orb-1" aria-hidden="true"></div>
      <div class="landing-orb landing-orb-2" aria-hidden="true"></div>
      <div class="landing-orb landing-orb-3" aria-hidden="true"></div>

      <header class="topbar-public">
        <div class="brand-lockup" data-action="go-landing">
          ${renderHumi('happy', 38)}
          <span class="gradient-text">${txt.brandName}</span>
        </div>
        ${renderTopSwitches()}
      </header>

      <section class="hero-section">
        <div>
          <span class="pill-badge">${txt.landing.pill}</span>
          <h1 class="hero-title">
            ${txt.landing.headlineA}<br />
            <span class="gradient-text">${txt.landing.headlineB}</span>
          </h1>
          <p class="hero-sub">${txt.landing.sub}</p>
          <div class="hero-ctas">
            <button type="button" class="btn-chunky btn-primary" data-action="start-onboarding">
              ${txt.landing.ctaStart}
            </button>
            ${continueBtn}
          </div>
          <div class="hero-hint">${txt.landing.ctaHint}</div>
        </div>

        <div class="hero-preview-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <div style="display:flex;align-items:center;gap:12px;">
              <button type="button" class="hero-humi-btn" data-action="poke-hero-humi" aria-label="Wave to Humi">
                ${renderHumi(heroState.liveLoading ? 'thinking' : curScore >= 90 && heroState.mode === 'flip' ? 'celebrate' : curMood, 68)}
                <span class="humi-poke-tag">${escapeHtml(txt.landing.humiPokeHint)}</span>
              </button>
              <div>
                <div style="font-size:11.5px;font-weight:800;color:var(--emerald);text-transform:uppercase;letter-spacing:0.06em;">
                  ${state.lang === 'zh' ? '认识小伙伴 · Humi' : 'Meet Humi · Interactive'}
                </div>
                <div style="font-size:17px;font-weight:800;margin-top:2px;">
                  ${state.lang === 'zh' ? '亲手试一试效果' : 'Try It Right Here'}
                </div>
              </div>
            </div>

            <div class="hero-mode-tabs">
              <button type="button" class="hero-mode-tab ${heroState.mode === 'flip' ? 'active' : ''}" data-action="hero-mode" data-mode="flip">${escapeHtml(txt.landing.modeFlip)}</button>
              <button type="button" class="hero-mode-tab ${heroState.mode === 'live' ? 'active' : ''}" data-action="hero-mode" data-mode="live">⚡ ${escapeHtml(txt.landing.modeLive)}</button>
            </div>
          </div>

          <div class="humi-speech" style="padding:12px 14px;margin-top:12px;font-size:13.5px;">
            ${renderRichText(curGreeting, state.lang)}
          </div>

          ${heroInteractiveBody}
        </div>
      </section>

      <section class="hero-features">
        <div class="card feature-card">
          <div class="feature-icon">${renderBadgeIcon('book', 22)}</div>
          <h3>${txt.landing.feature1Title}</h3>
          <p>${txt.landing.feature1Desc}</p>
        </div>
        <div class="card feature-card">
          <div class="feature-icon">${renderBadgeIcon('spark', 22)}</div>
          <h3>${txt.landing.feature2Title}</h3>
          <p>${txt.landing.feature2Desc}</p>
        </div>
        <div class="card feature-card">
          <div class="feature-icon">${renderBadgeIcon('trophy', 22)}</div>
          <h3>${txt.landing.feature3Title}</h3>
          <p>${txt.landing.feature3Desc}</p>
        </div>
      </section>
    </div>
  `;
}

// ============================================================================
// 2. ONBOARDING WIZARD (WITH OPTIONAL PRIVACY-FIRST GOAL)
// ============================================================================
function renderOnboarding() {
  const txt = t();
  const step = state.onboardingStep;
  const pct = Math.round((step / 3) * 100);

  let bodyHtml = '';
  if (step === 1) {
    bodyHtml = `
      <h2 style="margin:0 0 8px;font-size:26px;font-weight:800;">${txt.onboarding.step1Title}</h2>
      <p style="margin:0;color:var(--text-secondary);">${txt.onboarding.step1Sub}</p>
      <input id="ob-name-input" class="input-lg" type="text" maxlength="24"
        value="${escapeHtml(state.name)}"
        placeholder="${escapeHtml(txt.onboarding.namePlaceholder)}" />
      <div style="display:flex;justify-content:flex-end;margin-top:22px;">
        <button type="button" class="btn-chunky btn-primary" data-action="ob-next">${txt.onboarding.next}</button>
      </div>
    `;
  } else if (step === 2) {
    const keys = ['student', 'worker', 'curious'];
    bodyHtml = `
      <h2 style="margin:0 0 8px;font-size:26px;font-weight:800;">${txt.onboarding.step2Title}</h2>
      <p style="margin:0;color:var(--text-secondary);">${txt.onboarding.step2Sub}</p>
      <div class="choice-grid">
        ${keys
          .map((k) => {
            const p = txt.personas[k];
            const sel = state.persona === k ? 'selected' : '';
            return `
              <button type="button" class="choice-card ${sel}" data-action="ob-persona" data-val="${k}">
                <div>
                  <div style="font-size:17px;font-weight:800;">${p.name}</div>
                  <div style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">${p.desc}</div>
                </div>
                <span class="pill-badge">${p.badge}</span>
              </button>
            `;
          })
          .join('')}
      </div>
      <div class="form-field" style="margin-top:6px;">
        <label for="ob-goal-input">${txt.onboarding.customGoalLabel}</label>
        <input id="ob-goal-input" class="form-control" type="text" maxlength="80"
          value="${escapeHtml(state.customGoal)}"
          placeholder="${escapeHtml(txt.onboarding.customGoalPlaceholder)}" />
        <div style="font-size:12px;color:var(--text-muted);margin-top:5px;">${txt.onboarding.customGoalHint}</div>
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:16px;">
        <button type="button" class="btn-chunky btn-secondary" data-action="ob-back">${txt.onboarding.back}</button>
        <button type="button" class="btn-chunky btn-primary" data-action="ob-next">${txt.onboarding.next}</button>
      </div>
    `;
  } else {
    const keys = ['beginner', 'occasional', 'improver'];
    bodyHtml = `
      <h2 style="margin:0 0 8px;font-size:26px;font-weight:800;">${txt.onboarding.step3Title}</h2>
      <p style="margin:0;color:var(--text-secondary);">${txt.onboarding.step3Sub}</p>
      <div class="choice-grid">
        ${keys
          .map((k) => {
            const lv = txt.levels[k];
            const sel = state.level === k ? 'selected' : '';
            return `
              <button type="button" class="choice-card ${sel}" data-action="ob-level" data-val="${k}">
                <div>
                  <div style="font-size:17px;font-weight:800;">${lv.name}</div>
                  <div style="font-size:13.5px;color:var(--text-secondary);margin-top:4px;">${lv.desc}</div>
                </div>
              </button>
            `;
          })
          .join('')}
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:16px;">
        <button type="button" class="btn-chunky btn-secondary" data-action="ob-back">${txt.onboarding.back}</button>
        <button type="button" class="btn-chunky btn-emerald" data-action="ob-finish">${txt.onboarding.finish}</button>
      </div>
    `;
  }

  return `
    <div class="onboarding-wrap">
      <header class="topbar-public">
        <div class="brand-lockup" data-action="go-landing">
          ${renderHumi('happy', 36)}
          <span class="gradient-text">${txt.brandName}</span>
        </div>
        ${renderTopSwitches()}
      </header>
      <div class="card onboarding-card">
        <div class="step-dots">
          <span style="font-size:13px;font-weight:800;color:var(--blue);white-space:nowrap;">
            ${txt.onboarding.stepOf.replace('{n}', step)}
          </span>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
        ${bodyHtml}
      </div>
    </div>
  `;
}

// ============================================================================
// 3. LIVING DUOLINGO-STYLE LEARN PATH + DAILY 60s RESCUE + INFINITE UNITS
// ============================================================================
function renderDailyFixBannerHtml() {
  const txt = t();
  const clearedToday = state.lastDailyFixDate === getTodayStr();
  return `
    <div class="daily-fix-banner ${clearedToday ? 'cleared' : ''}">
      <div style="display:flex;align-items:center;gap:14px;">
        ${renderHumi(clearedToday ? 'celebrate' : 'wave', 54)}
        <div>
          <span class="pill-badge" style="${clearedToday ? 'color:var(--emerald-dark);' : ''}">
            ⚡ ${clearedToday ? txt.learn.dailyFixDoneTag : txt.learn.dailyFixPill}
          </span>
          <div style="font-size:17px;font-weight:800;margin-top:4px;">${txt.learn.dailyFixTitle}</div>
          <div style="font-size:13.5px;color:var(--text-secondary);margin-top:2px;">${txt.learn.dailyFixSub}</div>
        </div>
      </div>
      <button type="button" class="btn-chunky ${clearedToday ? 'btn-secondary' : 'btn-emerald'}" style="white-space:nowrap;" data-action="open-daily-fix">
        ${clearedToday ? txt.learn.dailyFixAgain : txt.learn.dailyFixPlay}
      </button>
    </div>
  `;
}

function renderLearnTab() {
  const txt = t();
  const allUnits = getAllUnits();
  const nextUnitNum = allUnits.length + 1;
  const nextId = getNextRecommendedNodeId();
  const offsets = [0, 2, 1];

  const unitsHtml = allUnits
    .map((baseU, uIdx) => {
      const unit = getUnitForPersona(baseU.id, state.persona, state.customUnits);
      const unitTitle = unit.title?.[state.lang] || unit.title?.en || `Unit ${unit.number}`;
      const unitSub = unit.subtitle?.[state.lang] || unit.subtitle?.en || '';
      const unitHeaderLabel =
        state.lang === 'zh' ? `第 ${unit.number} 单元` : `${txt.learn.unitLabel} ${unit.number}`;

      const sideClass = uIdx % 2 === 0 ? 'side-right' : 'side-left';
      const humiTipText = unit.humiTip?.[state.lang] || unit.humiTip?.en || '';
      const humiMood = unit.humiMood || 'happy';

      const nodesHtml = unit.nodesList
        .map((node, idx) => {
          const done = state.completedNodes.includes(node.id);
          const isCurrent = node.id === nextId && !done;
          const isBoss = node.type === 'boss_challenge';

          const stateCls = done ? 'completed' : 'unlocked';
          const bossCls = isBoss ? 'boss' : '';
          const tag =
            node.type === 'spot_flaw'
              ? txt.learn.node1Tag
              : node.type === 'prompt_blocks'
                ? txt.learn.node2Tag
                : txt.learn.node3Tag;

          const iconHtml = done
            ? '✓'
            : isBoss
              ? renderBadgeIcon('trophy', 28)
              : node.type === 'prompt_blocks'
                ? renderBadgeIcon('pen', 24)
                : renderBadgeIcon('spark', 24);

          const calloutLabel = state.completedNodes.length === 0 ? txt.learn.startBadge : txt.learn.nextBadge;

          return `
            <div class="node-row node-offset-${offsets[idx % 3]}">
              ${isCurrent ? `<div class="start-bubble">${calloutLabel}</div>` : ''}
              <button
                type="button"
                class="node-circle ${stateCls} ${bossCls}"
                data-action="open-node"
                data-unit="${unit.id}"
                data-node="${node.id}"
              >
                ${isCurrent ? '<span class="node-pulse"></span>' : ''}
                ${iconHtml}
              </button>
              <div class="node-label-card">
                <div class="node-tag">${tag} · +${node.xp} XP</div>
                <div class="node-name">${escapeHtml(node.title?.[state.lang] || node.title?.en || '')}</div>
              </div>
            </div>
          `;
        })
        .join('');

      const chestId = `chest-${unit.id}`;
      const chestOpened = state.openedChests.includes(chestId);
      const chestHtml =
        uIdx < allUnits.length - 1
          ? `
          <div class="chest-row">
            <button type="button" class="chest-btn ${chestOpened ? 'opened' : ''}" data-action="open-chest" data-chest="${chestId}" ${chestOpened ? 'disabled' : ''}>
              ${renderChestSvg(chestOpened, 40)}
              <span>${chestOpened ? txt.learn.chestOpened : txt.learn.chestLocked}</span>
            </button>
          </div>
        `
          : '';

      return `
        <section class="unit-block">
          <div class="unit-banner unit-${unit.color || 'blue'}">
            <div>
              <div class="unit-kicker">
                ${unitHeaderLabel} ${unit.isCustom ? `· ${txt.learn.customUnitTag}` : ''}
              </div>
              <h2 class="unit-title">${escapeHtml(unitTitle)}</h2>
              <p class="unit-sub">${escapeHtml(unitSub)}</p>
            </div>
            <span class="pill-badge" style="background:rgba(255,255,255,0.2);color:#FFF;border-color:rgba(255,255,255,0.35);">
              ${unit.nodesList.filter((n) => state.completedNodes.includes(n.id)).length} / 3
            </span>
          </div>

          <div class="path-stage">
            <svg class="path-trail-svg" viewBox="0 0 340 420" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M 170 46 C 170 120, 226 120, 226 198 C 226 276, 114 276, 114 354"
                fill="none"
                stroke="var(--border-strong)"
                stroke-width="6"
                stroke-dasharray="10 10"
                stroke-linecap="round"
              />
            </svg>
            <div class="nodes-lane">${nodesHtml}</div>
            <div class="unit-mascot-companion ${sideClass}">
              ${renderHumi(humiMood, 78)}
              <div class="companion-bubble">${escapeHtml(humiTipText)}</div>
            </div>
          </div>

          ${chestHtml}
        </section>
      `;
    })
    .join('');

  const expectedKey = `${nextUnitNum}|${state.persona}|${state.level}|${state.customGoal}|${state.lang}`;
  const isReadyInstant = Boolean(unitPrefetchState.unit && unitPrefetchState.key === expectedKey);

  return `
    <div class="stage-header">
      <div>
        <h1>${txt.learn.headerTitle}</h1>
        <p>${txt.learn.headerSub}</p>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <span class="pill-badge">${txt.personas[state.persona].name}${state.customGoal ? ` · ${escapeHtml(state.customGoal)}` : ''}</span>
        <button type="button" class="btn-ghost" data-action="generate-unit" ${unitGenState.loading ? 'disabled' : ''}>
          ${unitGenState.loading ? txt.learn.genLoading.replace('{n}', nextUnitNum) : isReadyInstant ? `⚡ ${txt.learn.genQuickBtn}` : txt.learn.genQuickBtn}
        </button>
      </div>
    </div>

    ${renderDailyFixBannerHtml()}

    ${unitsHtml}

    <div class="generate-unit-card">
      <div style="display:flex;justify-content:center;margin-bottom:10px;">
        ${renderHumi(unitGenState.loading ? 'thinking' : 'celebrate', 68)}
      </div>
      ${isReadyInstant ? `<div style="margin-bottom:8px;"><span class="pill-badge" style="color:var(--emerald-dark);border-color:var(--emerald);">⚡ ${escapeHtml(txt.learn.genReadyPill)}</span></div>` : ''}
      <h2 style="margin:0 0 6px;font-size:21px;font-weight:800;">${txt.learn.genTitle.replace('{n}', nextUnitNum)}</h2>
      <p style="margin:0 0 16px;font-size:14px;color:var(--text-secondary);">${txt.learn.genSub}</p>
      <button type="button" class="btn-chunky ${isReadyInstant ? 'btn-emerald' : 'btn-primary'}" data-action="generate-unit" ${unitGenState.loading ? 'disabled' : ''}>
        ${
          unitGenState.loading
            ? txt.learn.genLoading.replace('{n}', nextUnitNum)
            : isReadyInstant
              ? `⚡ ${txt.learn.genReadyBtn.replace('{n}', nextUnitNum)}`
              : txt.learn.genBtn.replace('{n}', nextUnitNum)
        }
      </button>
      ${unitGenState.error ? `<div class="feedback-banner bad" style="text-align:left;">${escapeHtml(unitGenState.error)}</div>` : ''}
    </div>
  `;
}

// ============================================================================
// 4. STRICT SCORECARD + RED FLAGS + SCORE JUMP + PROMPT POCKET
// ============================================================================
function renderPromptPocketBlock() {
  const txt = t();
  const items = state.promptPocket || [];
  if (!items.length) {
    return `<div style="font-size:13.5px;color:var(--text-muted);">${txt.playground.pocketEmpty}</div>`;
  }
  return items
    .map(
      (item) => `
      <div class="pocket-item">
        <div style="font-size:13.5px;line-height:1.5;">${escapeHtml(item.text)}</div>
        <div style="display:flex;gap:6px;flex-shrink:0;">
          <button type="button" class="btn-ghost" style="padding:5px 10px;font-size:12px;" data-action="copy-text" data-id="${item.id}" data-text="${escapeHtml(item.text)}">
            ${copyFeedbackId === item.id ? txt.lesson.copiedBtn : txt.lesson.copyBtn}
          </button>
          <button type="button" class="btn-ghost" style="padding:5px 9px;font-size:12px;color:var(--rose);" data-action="remove-pocket" data-id="${item.id}">×</button>
        </div>
      </div>
    `
    )
    .join('');
}

function renderFixChecklistHtml(result, active) {
  if (!active || !result) return '';
  const txt = t();
  const flags = Array.isArray(result.redFlags) ? result.redFlags.filter(Boolean) : [];
  const weakCriteria = (result.criteria || []).filter((c) => Number(c.score) < 80).map((c) => c.label);
  const items = flags.length ? flags : weakCriteria;
  if (!items.length && !result.feedback) return '';
  return `
    <div class="fix-checklist-banner">
      <div style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:800;color:var(--blue);">
        ${renderHumi('teach', 32)}
        <span>${txt.lesson.fixChecklistBanner}</span>
      </div>
      ${
        items.length
          ? `<div class="fix-checklist-items">${items.map((it) => `<span class="fix-check-chip">✨ ${escapeHtml(it)}</span>`).join('')}</div>`
          : `<div style="font-size:13px;margin-top:6px;">${escapeHtml(result.feedback)}</div>`
      }
    </div>
  `;
}

function renderBossResultBlock(result, originalPrompt, prevScore = null, proPrompt = '', proWhy = '', contextKey = 'boss') {
  const txt = t();
  if (!result) return '';
  const passed = result.score >= 70;
  const jumpDiff = prevScore !== null && result.score > prevScore ? result.score - prevScore : 0;
  const showCompare = contextKey === 'playground' ? playgroundState.showReplyCompare : Boolean(lessonSession?.showReplyCompare);

  const jumpBanner =
    jumpDiff > 0
      ? `<div class="score-jump-banner">${renderHumi('celebrate', 40)}<span>${txt.lesson.scoreJumpMsg.replace('{old}', prevScore).replace('{new}', result.score).replace('{diff}', jumpDiff)}</span></div>`
      : '';

  const redFlags = Array.isArray(result.redFlags) ? result.redFlags.filter(Boolean) : [];
  const redFlagsHtml =
    redFlags.length > 0
      ? `
      <div class="red-flags-box">
        <div style="font-size:13px;font-weight:800;color:var(--rose);">${txt.lesson.redFlagsTitle}</div>
        <ul>${redFlags.map((rf) => `<li>${escapeHtml(rf)}</li>`).join('')}</ul>
      </div>
    `
      : '';

  const criteriaHtml = (result.criteria || [])
    .map(
      (c) => `
      <div class="bar-row">
        <span>${escapeHtml(c.label)}</span>
        <span style="text-align:right;color:var(--blue);">${c.score}/100</span>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, Math.max(0, c.score))}%"></div></div>
      </div>
    `
    )
    .join('');

  const finalProPrompt = result.proPrompt || proPrompt;
  const finalProWhy = result.proWhy || proWhy;
  const proSampleReply = result.proSampleReply || '';
  const alreadySaved = (state.promptPocket || []).some((p) => p.text === finalProPrompt);

  const replyCompareHtml = proSampleReply
    ? `
      <div style="margin-top:12px;">
        <button type="button" class="btn-ghost" style="font-size:12.5px;" data-action="toggle-reply-compare" data-ctx="${contextKey}">
          ${showCompare ? txt.lesson.compareRepliesHide : txt.lesson.compareRepliesShow}
        </button>
        ${
          showCompare
            ? `
            <div class="before-after-grid" style="margin-top:10px;">
              <div class="ba-box before">
                <div style="font-size:11.5px;font-weight:800;color:var(--rose);margin-bottom:6px;text-transform:uppercase;">${txt.lesson.weakReplyCol}</div>
                <div style="white-space:pre-line;">${escapeHtml(result.aiOutput)}</div>
              </div>
              <div class="ba-box after">
                <div style="font-size:11.5px;font-weight:800;color:var(--emerald-dark);margin-bottom:6px;text-transform:uppercase;">${txt.lesson.strongReplyCol}</div>
                <div style="white-space:pre-line;">${escapeHtml(proSampleReply)}</div>
              </div>
            </div>
          `
            : ''
        }
      </div>
    `
    : '';

  const proSection = finalProPrompt
    ? `
      <div class="card" style="padding:18px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
          <div style="font-size:14px;font-weight:800;">${txt.lesson.proUpgradeTitle}</div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn-ghost" style="padding:5px 10px;font-size:12px;" data-action="save-pocket" data-text="${escapeHtml(finalProPrompt)}">
              ${alreadySaved ? txt.lesson.savedPocket : txt.lesson.savePocket}
            </button>
            <button type="button" class="btn-ghost" style="padding:5px 10px;font-size:12px;" data-action="copy-text" data-id="pro-copy" data-text="${escapeHtml(finalProPrompt)}">
              ${copyFeedbackId === 'pro-copy' ? txt.lesson.copiedBtn : txt.lesson.copyBtn}
            </button>
          </div>
        </div>
        <div class="compare-grid">
          <div class="compare-col">
            <div style="font-size:12px;font-weight:800;color:var(--text-muted);margin-bottom:6px;">${txt.lesson.yoursCol}</div>
            <div>${escapeHtml(originalPrompt)}</div>
          </div>
          <div class="compare-col pro">
            <div style="font-size:12px;font-weight:800;color:var(--emerald-dark);margin-bottom:6px;">${txt.lesson.proCol}</div>
            <div>${escapeHtml(finalProPrompt)}</div>
          </div>
        </div>
        ${
          finalProWhy
            ? `<div style="margin-top:12px;font-size:13.5px;color:var(--text-secondary);"><strong>${txt.lesson.whyBetter}</strong> ${renderRichText(finalProWhy, state.lang)}</div>`
            : ''
        }
      </div>
    `
    : '';

  return `
    <div class="scorecard-wrap">
      ${jumpBanner}
      <div class="score-hero">
        <div class="score-ring" style="${passed ? '' : 'background:linear-gradient(135deg,#F59E0B,#EF4444);'}">${result.score}</div>
        <div style="flex:1;">
          <span class="pill-badge" style="color:${passed ? 'var(--emerald-dark)' : 'var(--rose)'};">
            ${passed ? txt.lesson.passBadge : txt.lesson.retryBadge}
          </span>
          <div class="criteria-bars">${criteriaHtml}</div>
        </div>
      </div>

      ${redFlagsHtml}

      <div class="card" style="padding:18px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
          <div style="display:flex;align-items:center;gap:10px;">
            ${renderHumi(passed ? 'celebrate' : 'oops', 42)}
            <div style="font-size:13px;font-weight:800;color:var(--blue);">${txt.lesson.coachTipsTitle}</div>
          </div>
          ${
            result.score < 92
              ? `<button type="button" class="btn-chunky btn-emerald" style="padding:8px 14px;font-size:12.5px;" data-action="coach-fix-retry" data-ctx="${contextKey}">
                  ✨ ${txt.lesson.fixWithTipBtn}
                </button>`
              : ''
          }
        </div>
        <div style="font-size:14.5px;line-height:1.55;">${escapeHtml(result.feedback)}</div>
      </div>

      <div class="card" style="padding:18px;">
        <div style="font-size:13px;font-weight:800;color:var(--emerald-dark);margin-bottom:8px;">${txt.lesson.liveOutputTitle}</div>
        <div class="ai-output-box">${escapeHtml(result.aiOutput)}</div>
        ${replyCompareHtml}
        ${renderFollowupChatHtml(contextKey)}
      </div>

      ${proSection}
    </div>
  `;
}

function renderFollowupChatHtml(contextKey) {
  const txt = t();
  const isPg = contextKey === 'playground';
  const thread = isPg ? playgroundState.followups || [] : lessonSession?.followups || [];
  const val = isPg ? playgroundState.followupInput || '' : lessonSession?.followupInput || '';
  const loading = isPg ? playgroundState.followupLoading : Boolean(lessonSession?.followupLoading);
  const chips = [txt.lesson.followupChip1, txt.lesson.followupChip2, txt.lesson.followupChip3];

  const threadHtml = thread.length
    ? `<div class="followup-thread">
        ${thread
          .map(
            (m) => `
            <div class="followup-bubble ${m.role === 'assistant' ? 'assistant' : 'user'}">
              ${m.role === 'assistant' ? '<strong>Humi AI:</strong> ' : ''}${escapeHtml(m.content)}
            </div>
          `
          )
          .join('')}
      </div>`
    : '';

  return `
    <div class="followup-box">
      <div style="font-size:12.5px;font-weight:800;color:var(--blue);margin-bottom:8px;">💬 ${txt.lesson.followupTitle}</div>
      ${threadHtml}
      <div class="starter-chips" style="margin-bottom:8px;">
        ${chips
          .map(
            (ch) => `
            <button type="button" class="starter-chip" style="padding:4px 10px;font-size:11.5px;" data-action="followup-chip" data-ctx="${contextKey}" data-text="${escapeHtml(ch)}" ${loading ? 'disabled' : ''}>
              + ${escapeHtml(ch)}
            </button>
          `
          )
          .join('')}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <input id="followup-input-${contextKey}" class="form-control" style="flex:1;min-width:180px;" type="text" maxlength="300"
          value="${escapeHtml(val)}"
          placeholder="${escapeHtml(txt.lesson.followupPlaceholder)}" />
        <button type="button" class="btn-chunky btn-secondary" style="padding:8px 16px;font-size:13px;" data-action="send-followup" data-ctx="${contextKey}" ${loading ? 'disabled' : ''}>
          ${loading ? txt.lesson.followupSending : txt.lesson.followupSend}
        </button>
      </div>
    </div>
  `;
}

// ============================================================================
// 5. PRACTICE (PLAYGROUND) TAB
// ============================================================================
function renderPlaygroundTab() {
  const txt = t();
  const startersHtml = PLAYGROUND_STARTERS.map(
    (s) => `
      <button type="button" class="starter-chip" data-action="pg-starter" data-id="${s.id}">
        ${escapeHtml(s.title[state.lang])}
      </button>
    `
  ).join('');

  return `
    <div class="stage-header">
      <div>
        <h1>${txt.playground.title}</h1>
        <p>${txt.playground.sub}</p>
      </div>
    </div>

    <div class="card" style="padding:22px;margin-bottom:20px;">
      <div style="font-size:13px;font-weight:800;color:var(--text-secondary);margin-bottom:8px;">${txt.playground.startersTitle}</div>
      <div class="starter-chips">${startersHtml}</div>

      <div class="form-field" style="margin-top:14px;">
        <label for="pg-goal">${txt.playground.goalLabel}</label>
        <input id="pg-goal" class="form-control" type="text"
          value="${escapeHtml(playgroundState.goal)}"
          placeholder="${escapeHtml(txt.playground.goalPlaceholder)}" />
      </div>

      <div class="form-field">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <label for="pg-prompt" style="margin:0;">${txt.playground.promptLabel}</label>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="magic-polish-btn" data-action="magic-polish" data-ctx="playground" ${playgroundState.polishing ? 'disabled' : ''}>
              🪄 ${playgroundState.polishing ? txt.lesson.magicPolishingBtn : txt.lesson.magicPolishBtn}
            </button>
            ${renderMicButton('playground')}
          </div>
        </div>
        <div style="font-size:12.5px;font-weight:700;color:var(--blue);margin-bottom:8px;">${txt.lesson.promptRuleHint}</div>
        ${playgroundState.polishNote ? `<div class="polish-note-pill">✨ ${escapeHtml(playgroundState.polishNote)}</div>` : ''}
        ${renderFixChecklistHtml(playgroundState.result, playgroundState.fixingChecklist)}
        <textarea id="pg-prompt" class="prompt-textarea"
          placeholder="${escapeHtml(txt.lesson.promptPlaceholder)}">${escapeHtml(playgroundState.prompt)}</textarea>
      </div>

      <div id="pg-typing-meter">${renderTypingMeterHtml(playgroundState.prompt)}</div>

      <button type="button" class="btn-chunky btn-primary" data-action="pg-run" ${playgroundState.loading ? 'disabled' : ''}>
        ${playgroundState.loading ? txt.lesson.runningBoss : txt.playground.runBtn}
      </button>

      ${playgroundState.error ? `<div class="feedback-banner bad">${escapeHtml(playgroundState.error)}</div>` : ''}
      ${renderBossResultBlock(playgroundState.result, playgroundState.prompt, playgroundState.prevScore, '', '', 'playground')}
    </div>

    <div class="card" style="padding:20px;">
      <h2 style="margin:0 0 12px;font-size:17px;font-weight:800;">${txt.playground.pocketTitle}</h2>
      ${renderPromptPocketBlock()}
    </div>
  `;
}

// ============================================================================
// 6. QUESTS TAB
// ============================================================================
function renderQuestsTab() {
  const txt = t();
  const doneCount = state.completedNodes.length;
  const bossBeatCount = Object.values(state.bossScores).filter((s) => s >= 70).length;

  const quests = [
    {
      title: state.lang === 'zh' ? '完成任意 1 个学习小步骤' : 'Finish 1 Learning Step',
      progress: Math.min(1, doneCount),
      target: 1,
      reward: '+25 XP'
    },
    {
      title: state.lang === 'zh' ? '累计获得 50 XP 经验值' : 'Earn 50 Total XP',
      progress: Math.min(50, state.xp),
      target: 50,
      reward: '+1 Streak'
    },
    {
      title: state.lang === 'zh' ? '在动手练一练中拿到 70 分以上' : 'Score 70+ on a Real Practice Task',
      progress: Math.min(1, bossBeatCount),
      target: 1,
      reward: '+40 XP'
    }
  ];

  const tomorrowQuests = [
    {
      title: state.lang === 'zh' ? '点开 3 个大白话词典词条巩固记忆' : 'Explore 3 new plain-English words in Glossary',
      reward: '+20 XP'
    },
    {
      title: state.lang === 'zh' ? '用“生活比方”帮自己学懂 1 个新概念' : 'Ask AI to explain 1 tricky topic with an everyday story',
      reward: '+35 XP'
    },
    {
      title: state.lang === 'zh' ? '生成并完成 1 个属于你的专属定制单元' : 'Generate and play 1 Personalized Unit on your path',
      reward: '+45 XP'
    }
  ];

  const unlockedBadges = {
    first_step: doneCount >= 1,
    speed_fixer: (state.dailyFixesWon || 0) >= 1,
    jargon_buster: state.glossaryTaps.length >= 3,
    unit1_clear: state.completedNodes.includes('u1-n3'),
    boss_hunter: Math.max(0, ...Object.values(state.bossScores)) >= 80,
    safety_shield: state.completedNodes.includes('u5-n3'),
    polyglot: state.switchedLang
  };

  const peers = [
    { name: 'Lin Wei', xp: 195 },
    { name: 'Maya Chen', xp: 145 },
    { name: state.name || (state.lang === 'zh' ? '你' : 'You'), xp: state.xp, isMe: true },
    { name: 'David Park', xp: 90 },
    { name: 'Sofia Li', xp: 45 }
  ].sort((a, b) => b.xp - a.xp);

  return `
    <div class="stage-header">
      <div>
        <h1>${txt.quests.title}</h1>
        <p>${txt.quests.sub}</p>
      </div>
    </div>

    ${renderDailyFixBannerHtml()}

    <div class="card" style="padding:20px;margin-bottom:20px;">
      <h2 style="margin:0 0 14px;font-size:18px;font-weight:800;">${txt.quests.dailyTitle}</h2>
      ${quests
        .map((q) => {
          const pct = Math.round((q.progress / q.target) * 100);
          const done = q.progress >= q.target;
          return `
            <div style="margin-bottom:14px;">
              <div style="display:flex;justify-content:space-between;font-size:14px;font-weight:700;margin-bottom:6px;">
                <span>${escapeHtml(q.title)}</span>
                <span style="color:${done ? 'var(--emerald-dark)' : 'var(--blue)'};">
                  ${done ? txt.quests.claimed : `${q.progress}/${q.target} · ${q.reward}`}
                </span>
              </div>
              <div class="progress-track" style="margin-left:0;">
                <div class="progress-fill" style="width:${pct}%"></div>
              </div>
            </div>
          `;
        })
        .join('')}
    </div>

    <div class="card" style="padding:20px;margin-bottom:20px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px;">
        <h2 style="margin:0;font-size:18px;font-weight:800;">${txt.quests.tomorrowTitle}</h2>
        <span class="pill-badge">${txt.quests.tomorrowTag}</span>
      </div>
      ${tomorrowQuests
        .map(
          (tq) => `
          <div class="tomorrow-card">
            <span style="font-size:14px;font-weight:700;color:var(--text-secondary);">${escapeHtml(tq.title)}</span>
            <span class="criteria-tag">${escapeHtml(tq.reward)}</span>
          </div>
        `
        )
        .join('')}
    </div>

    <div class="card" style="padding:20px;margin-bottom:20px;">
      <h2 style="margin:0 0 14px;font-size:18px;font-weight:800;">${txt.quests.badgesTitle}</h2>
      <div class="badges-grid">
        ${BADGES_DEF.map((b) => {
          const ok = Boolean(unlockedBadges[b.id]);
          return `
            <div class="badge-card ${ok ? '' : 'locked'}">
              <div class="badge-icon-wrap">${renderBadgeIcon(b.icon, 24)}</div>
              <div style="font-size:14px;font-weight:800;">${escapeHtml(b.title[state.lang])}</div>
              <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px;">${escapeHtml(b.desc[state.lang])}</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <div class="card" style="padding:20px;">
      <h2 style="margin:0 0 14px;font-size:18px;font-weight:800;">${txt.quests.boardTitle}</h2>
      ${peers
        .map(
          (p, i) => `
          <div class="leader-row ${p.isMe ? 'me' : ''}">
            <div style="display:flex;align-items:center;gap:12px;">
              <span style="font-weight:800;width:24px;color:var(--blue);">#${i + 1}</span>
              <span style="font-weight:700;">${escapeHtml(p.name)}</span>
              ${p.isMe ? `<span class="pill-badge">${txt.quests.youTag}</span>` : ''}
            </div>
            <span style="font-weight:800;color:var(--emerald-dark);">${p.xp} XP</span>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

// ============================================================================
// 7. GLOSSARY TAB (ASK HUMI ANYTHING + PERSONAL EXAMPLES + 125 WORDS)
// ============================================================================
function renderGlossaryTab() {
  const txt = t();
  const q = glossaryFilter.query.trim().toLowerCase();
  const cat = glossaryFilter.category;

  const filtered = GLOSSARY_TERMS.filter((item) => {
    if (cat !== 'all' && item.category !== cat) return false;
    if (!q) return true;
    const hay = `${item.term.en} ${item.term.zh} ${item.simple.en} ${item.simple.zh} ${item.analogy.en} ${item.analogy.zh}`.toLowerCase();
    return hay.includes(q);
  });

  const visible = filtered.slice(0, glossaryFilter.limit);
  const hasMore = filtered.length > visible.length;

  const cats = [
    ['all', txt.glossary.allCat],
    ['basics', txt.glossary.basicsCat],
    ['techniques', txt.glossary.techniquesCat],
    ['safety', txt.glossary.safetyCat],
    ['learning', txt.glossary.learningCat]
  ];

  const countCaption = txt.glossary.showingCount
    .replace('{shown}', visible.length)
    .replace('{total}', filtered.length);

  const askRes = glossaryAskState.result;
  const askResultHtml = askRes
    ? `
      <div class="card" style="padding:18px;margin-top:14px;">
        ${askRes.isAiRelated === false ? `<div class="non-ai-notice">${escapeHtml(askRes.notice || txt.glossary.nonAiNotice)}</div>` : ''}
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
          ${renderHumi('teach', 42)}
          <h3 style="margin:0;font-size:18px;font-weight:800;color:var(--blue);">${escapeHtml(askRes.title || glossaryAskState.query)}</h3>
        </div>
        <p style="margin:0 0 8px;font-size:15px;line-height:1.55;">${escapeHtml(askRes.simple)}</p>
        ${askRes.analogy ? `<div class="popover-subbox"><strong>${txt.glossary.analogyLabel}:</strong> ${escapeHtml(askRes.analogy)}</div>` : ''}
        ${askRes.example ? `<div class="popover-subbox"><strong>${txt.glossary.exampleLabel}:</strong> ${escapeHtml(askRes.example)}</div>` : ''}
      </div>
    `
    : '';

  return `
    <div class="stage-header">
      <div>
        <h1>${txt.glossary.title}</h1>
        <p>${txt.glossary.sub}</p>
      </div>
    </div>

    <div class="ask-humi-box">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:10px;">
          ${renderHumi(glossaryAskState.loading ? 'thinking' : 'happy', 40)}
          <strong style="font-size:16px;">${txt.glossary.askTitle}</strong>
        </div>
        ${renderMicButton('glossary')}
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <input id="ask-humi-input" class="form-control" style="flex:1;min-width:220px;background:var(--bg-elevated);" type="text"
          value="${escapeHtml(glossaryAskState.query)}"
          placeholder="${escapeHtml(txt.glossary.askPlaceholder)}" />
        <button type="button" class="btn-chunky btn-primary" style="padding:10px 18px;" data-action="ask-humi" ${glossaryAskState.loading ? 'disabled' : ''}>
          ${glossaryAskState.loading ? txt.glossary.askingBtn : txt.glossary.askBtn}
        </button>
      </div>
      ${glossaryAskState.error ? `<div class="feedback-banner bad">${escapeHtml(glossaryAskState.error)}</div>` : ''}
      ${askResultHtml}
    </div>

    <div class="card" style="padding:18px;margin-bottom:18px;">
      <input id="glossary-search" class="form-control" type="text"
        value="${escapeHtml(glossaryFilter.query)}"
        placeholder="${escapeHtml(txt.glossary.searchPlaceholder)}" />
      <div class="starter-chips" style="margin-top:12px;margin-bottom:0;">
        ${cats
          .map(
            ([id, label]) => `
            <button type="button" class="starter-chip"
              style="${cat === id ? 'border-color:var(--blue);color:var(--blue);background:var(--grad-soft);' : ''}"
              data-action="glossary-cat" data-cat="${id}">${label}</button>
          `
          )
          .join('')}
      </div>
    </div>

    <div class="glossary-grid">
      ${visible
        .map((item) => {
          const dd = glossaryDeepDive[item.id];
          return `
            <div class="card glossary-card">
              <h3 style="margin:0 0 8px;font-size:17px;font-weight:800;color:var(--blue);">${escapeHtml(item.term[state.lang])}</h3>
              <p style="margin:0 0 10px;font-size:14.5px;line-height:1.55;">${escapeHtml(item.simple[state.lang])}</p>
              <div class="popover-subbox">
                <strong>${txt.glossary.analogyLabel}:</strong> ${escapeHtml(item.analogy[state.lang])}
              </div>
              <div class="popover-subbox">
                <strong>${txt.glossary.exampleLabel}:</strong> ${escapeHtml(item.example[state.lang])}
              </div>
              <div style="margin-top:12px;">
                <button type="button" class="btn-ghost" style="font-size:12.5px;" data-action="deep-dive-term" data-term="${item.id}" ${dd?.loading ? 'disabled' : ''}>
                  ${dd?.loading ? txt.glossary.personalLoading : txt.glossary.personalBtn}
                </button>
                ${
                  dd?.example
                    ? `<div class="popover-subbox" style="border:1.5px solid var(--emerald);background:rgba(16,185,129,0.08);">
                        <div>${escapeHtml(dd.example)}</div>
                        ${dd.tip ? `<div style="margin-top:4px;font-weight:700;color:var(--emerald-dark);">${escapeHtml(dd.tip)}</div>` : ''}
                      </div>`
                    : ''
                }
              </div>
            </div>
          `;
        })
        .join('')}
    </div>

    <div style="margin-top:20px;text-align:center;">
      <div style="font-size:13px;font-weight:700;color:var(--text-muted);margin-bottom:10px;">${countCaption}</div>
      ${
        hasMore
          ? `<button type="button" class="btn-chunky btn-secondary" data-action="glossary-more">${txt.glossary.showMore}</button>`
          : ''
      }
    </div>
  `;
}

// ============================================================================
// 8. CLEAN PROFILE TAB (ZERO API SETTINGS, ZERO ROADMAP)
// ============================================================================
function renderProfileTab() {
  const txt = t();
  const bossBeatCount = Object.values(state.bossScores).filter((s) => s >= 70).length;

  return `
    <div class="stage-header">
      <div>
        <h1>${txt.profile.title}</h1>
        <p>${txt.profile.sub}</p>
      </div>
    </div>

    <div class="card" style="padding:20px;margin-bottom:18px;">
      <h2 style="margin:0 0 14px;font-size:18px;font-weight:800;">${txt.profile.statsTitle}</h2>
      <div class="stats-strip">
        <div class="stat-pill"><div class="stat-val" style="color:var(--blue);">${state.xp}</div><div class="stat-lbl">${txt.sidebar.xp}</div></div>
        <div class="stat-pill"><div class="stat-val" style="color:var(--emerald);">${state.completedNodes.length}</div><div class="stat-lbl">${txt.profile.lessonsDone}</div></div>
        <div class="stat-pill"><div class="stat-val" style="color:var(--amber);">${bossBeatCount}</div><div class="stat-lbl">${txt.profile.bossesBeat}</div></div>
      </div>
    </div>

    <div class="card" style="padding:20px;margin-bottom:18px;">
      <h2 style="margin:0 0 10px;font-size:18px;font-weight:800;">${txt.profile.prefsTitle}</h2>

      <div class="switch-row">
        <strong>${txt.profile.themeLabel}</strong>
        <div class="toolbar-actions">
          <button type="button" class="toggle-pill ${state.theme === 'light' ? 'on' : ''}" data-action="set-theme" data-val="light">${txt.profile.lightOpt}</button>
          <button type="button" class="toggle-pill ${state.theme === 'dark' ? 'on' : ''}" data-action="set-theme" data-val="dark">${txt.profile.darkOpt}</button>
        </div>
      </div>

      <div class="switch-row">
        <strong>${txt.profile.langLabel}</strong>
        <div class="toolbar-actions">
          <button type="button" class="toggle-pill ${state.lang === 'en' ? 'on' : ''}" data-action="set-lang" data-val="en">English</button>
          <button type="button" class="toggle-pill ${state.lang === 'zh' ? 'on' : ''}" data-action="set-lang" data-val="zh">中文</button>
        </div>
      </div>

      <div class="switch-row">
        <strong>${txt.profile.soundLabel}</strong>
        <button type="button" class="toggle-pill ${state.sound ? 'on' : ''}" data-action="toggle-sound">${state.sound ? 'ON' : 'OFF'}</button>
      </div>

      <div class="grid-2" style="margin-top:14px;">
        <div class="form-field">
          <label for="prof-persona">${txt.profile.personaLabel}</label>
          <select id="prof-persona" class="form-control" data-action="change-persona">
            <option value="student" ${state.persona === 'student' ? 'selected' : ''}>${txt.personas.student.name}</option>
            <option value="worker" ${state.persona === 'worker' ? 'selected' : ''}>${txt.personas.worker.name}</option>
            <option value="curious" ${state.persona === 'curious' ? 'selected' : ''}>${txt.personas.curious.name}</option>
          </select>
        </div>
        <div class="form-field">
          <label for="prof-level">${txt.profile.levelLabel}</label>
          <select id="prof-level" class="form-control" data-action="change-level">
            <option value="beginner" ${state.level === 'beginner' ? 'selected' : ''}>${txt.levels.beginner.name}</option>
            <option value="occasional" ${state.level === 'occasional' ? 'selected' : ''}>${txt.levels.occasional.name}</option>
            <option value="improver" ${state.level === 'improver' ? 'selected' : ''}>${txt.levels.improver.name}</option>
          </select>
        </div>
      </div>

      <div class="form-field" style="margin-top:6px;">
        <label for="prof-goal">${txt.profile.goalLabel}</label>
        <input id="prof-goal" class="form-control" type="text" maxlength="80"
          value="${escapeHtml(state.customGoal)}"
          placeholder="${escapeHtml(txt.profile.goalPlaceholder)}" />
      </div>
    </div>

    <div class="card" style="padding:20px;margin-bottom:18px;">
      <h2 style="margin:0 0 12px;font-size:18px;font-weight:800;">${txt.profile.pocketTitle}</h2>
      ${renderPromptPocketBlock()}
    </div>

    <button type="button" class="btn-ghost" style="color:var(--rose);border-color:rgba(239,68,68,0.4);" data-action="reset-all">
      ${txt.profile.resetBtn}
    </button>
  `;
}

function renderAppShell() {
  const txt = t();
  const tabs = ['learn', 'playground', 'quests', 'glossary', 'profile'];
  const pInfo = txt.personas[state.persona];

  let mainContent = '';
  if (state.tab === 'learn') mainContent = renderLearnTab();
  else if (state.tab === 'playground') mainContent = renderPlaygroundTab();
  else if (state.tab === 'quests') mainContent = renderQuestsTab();
  else if (state.tab === 'glossary') mainContent = renderGlossaryTab();
  else mainContent = renderProfileTab();

  return `
    <div class="mobile-topbar">
      <div class="brand-lockup" data-action="go-landing">
        ${renderHumi('happy', 30)}
        <span class="gradient-text" style="font-size:18px;">${txt.brandName}</span>
      </div>
      <div style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:800;">
        <span style="color:var(--blue);">${state.xp} XP</span>
        <span style="color:var(--rose);">♥ ${state.hearts}</span>
        <button type="button" class="btn-ghost" style="padding:5px 9px;" data-action="toggle-lang">${state.lang === 'en' ? '中文' : 'EN'}</button>
        <button type="button" class="btn-ghost" style="padding:5px 9px;" data-action="toggle-theme">${state.theme === 'dark' ? '☀️' : '🌙'}</button>
      </div>
    </div>

    <div class="app-shell">
      <aside class="left-rail">
        <div>
          <div class="brand-lockup" data-action="go-landing">
            ${renderHumi('happy', 36)}
            <span class="gradient-text">${txt.brandName}</span>
          </div>
          <nav class="nav-list">
            ${tabs
              .map(
                (tabId) => `
                <button type="button" class="nav-btn ${state.tab === tabId ? 'active' : ''}" data-action="switch-tab" data-tab="${tabId}">
                  ${navIcon(tabId)}
                  <span>${txt.nav[tabId]}</span>
                </button>
              `
              )
              .join('')}
          </nav>
        </div>

        <div class="rail-footer">
          ${renderTopSwitches()}
        </div>
      </aside>

      <main class="center-stage">
        ${mainContent}
      </main>

      <aside class="right-rail">
        <div class="stats-strip">
          <div class="stat-pill"><div class="stat-val" style="color:var(--blue);">${state.xp}</div><div class="stat-lbl">${txt.sidebar.xp}</div></div>
          <div class="stat-pill"><div class="stat-val" style="color:var(--emerald);">${state.streak}</div><div class="stat-lbl">${txt.sidebar.streak}</div></div>
          <div class="stat-pill"><div class="stat-val" style="color:var(--rose);">♥ ${state.hearts}</div><div class="stat-lbl">${txt.sidebar.hearts}</div></div>
        </div>

        <div class="card" style="padding:18px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span style="font-size:12px;font-weight:800;color:var(--text-muted);text-transform:uppercase;">${txt.sidebar.personaCard}</span>
            <button type="button" class="btn-ghost" style="padding:4px 10px;font-size:12px;" data-action="switch-tab" data-tab="profile">
              ${txt.sidebar.switchPersona}
            </button>
          </div>
          <div style="font-size:18px;font-weight:800;margin-top:6px;">${pInfo.name}</div>
          <div style="font-size:13px;color:var(--text-secondary);margin-top:4px;line-height:1.45;">${pInfo.desc}</div>
        </div>

        <div class="card" style="padding:18px;">
          <div style="display:flex;align-items:center;gap:12px;">
            ${renderHumi('wave', 58)}
            <div style="font-size:15px;font-weight:800;">${escapeHtml(state.name || 'Friend')}</div>
          </div>
          <div class="humi-speech">${txt.sidebar.humiReady}</div>
        </div>
      </aside>
    </div>

    <nav class="mobile-bottomnav">
      ${tabs
        .map(
          (tabId) => `
          <button type="button" class="mobile-nav-btn ${state.tab === tabId ? 'active' : ''}" data-action="switch-tab" data-tab="${tabId}">
            ${navIcon(tabId)}
            <span>${txt.nav[tabId]}</span>
          </button>
        `
        )
        .join('')}
    </nav>
  `;
}

// ============================================================================
// 9. TEACH-FIRST LESSON PLAYER MODAL (INTERACTIVE SWITCHES + STRICT PRACTICE)
// ============================================================================
function renderLessonModal() {
  if (!lessonSession) return '';
  const txt = t();
  const unit = getUnitForPersona(lessonSession.unitId, state.persona, state.customUnits);
  const node = unit.nodesList.find((n) => n.id === lessonSession.nodeId);
  if (!node) return '';

  const teach = unit.teachIntro?.[state.lang] || unit.teachIntro?.en;
  const isTeach = lessonSession.phase === 'teach1' || lessonSession.phase === 'teach2';
  const pct =
    lessonSession.phase === 'teach1'
      ? 25
      : lessonSession.phase === 'teach2'
        ? 50
        : lessonSession.checked || lessonSession.bossResult
          ? 100
          : 75;

  let bodyHtml = '';

  if (lessonSession.phase === 'teach1' && teach?.card1) {
    const c1 = teach.card1;
    const ls = teach.liveSwitches;
    let liveBuilderHtml = '';
    if (ls && Array.isArray(ls.switches)) {
      const activeIds = lessonSession.activeSwitches || [];
      const activeObjs = ls.switches.filter((sw) => activeIds.includes(sw.id));
      const builtPrompt =
        activeObjs.length === 0
          ? ls.basePrompt
          : activeObjs.map((sw) => sw.promptAdd).join(' ');
      const builtReply =
        activeObjs.length === 0 ? ls.baseReply : activeObjs[activeObjs.length - 1].replyResult;
      const qualIndex = Math.min(3, activeObjs.length);
      const qualLabels = [txt.lesson.qualityWeak, txt.lesson.qualityBetter, txt.lesson.qualityStrong, txt.lesson.qualityPro];

      liveBuilderHtml = `
        <div class="live-switch-box">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <strong style="font-size:14px;">${txt.lesson.liveBuilderTitle}</strong>
            <span class="quality-pill quality-${qualIndex}">${qualLabels[qualIndex]}</span>
          </div>
          <div class="live-switch-grid">
            ${ls.switches
              .map(
                (sw) => `
                <button type="button" class="switch-chip ${activeIds.includes(sw.id) ? 'active' : ''}" data-action="toggle-teach-switch" data-id="${sw.id}">
                  ${escapeHtml(sw.label)}
                </button>
              `
              )
              .join('')}
          </div>
          <div class="before-after-grid" style="margin-top:8px;">
            <div class="ba-box">
              <div style="font-size:11.5px;font-weight:800;color:var(--blue);margin-bottom:5px;text-transform:uppercase;">${txt.lesson.livePromptLabel}</div>
              <div>${escapeHtml(builtPrompt)}</div>
            </div>
            <div class="ba-box ${qualIndex >= 2 ? 'after' : 'before'}">
              <div style="font-size:11.5px;font-weight:800;color:${qualIndex >= 2 ? 'var(--emerald-dark)' : 'var(--rose)'};margin-bottom:5px;text-transform:uppercase;">${txt.lesson.liveReplyLabel}</div>
              <div>${escapeHtml(builtReply)}</div>
            </div>
          </div>
        </div>
      `;
    }

    bodyHtml = `
      <div class="pill-badge">${txt.lesson.teachBadge.replace('{n}', '1')}</div>
      <div style="display:flex;align-items:center;gap:14px;margin-top:14px;">
        ${renderHumi('teach', 66)}
        <h2 style="margin:0;font-size:23px;font-weight:800;">${escapeHtml(c1.title)}</h2>
      </div>
      <div class="teach-card">
        <div style="font-size:15.5px;line-height:1.6;">${renderRichText(c1.explain, state.lang)}</div>
        ${
          liveBuilderHtml ||
          `<div class="before-after-grid">
            <div class="ba-box before">
              <div style="font-size:12px;font-weight:800;color:var(--rose);margin-bottom:6px;text-transform:uppercase;">${escapeHtml(c1.beforeLabel)}</div>
              <div>${escapeHtml(c1.beforeText)}</div>
            </div>
            <div class="ba-box after">
              <div style="font-size:12px;font-weight:800;color:var(--emerald-dark);margin-bottom:6px;text-transform:uppercase;">${escapeHtml(c1.afterLabel)}</div>
              <div>${escapeHtml(c1.afterText)}</div>
            </div>
          </div>`
        }
      </div>
      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn-chunky btn-primary" data-action="teach-next">${txt.lesson.teachNext}</button>
      </div>
    `;
  } else if (lessonSession.phase === 'teach2' && teach?.card2) {
    const c2 = teach.card2;
    bodyHtml = `
      <div class="pill-badge">${txt.lesson.teachBadge.replace('{n}', '2')}</div>
      <div style="display:flex;align-items:center;gap:14px;margin-top:14px;">
        ${renderHumi('happy', 66)}
        <h2 style="margin:0;font-size:23px;font-weight:800;">${escapeHtml(c2.title)}</h2>
      </div>
      <div class="teach-card">
        <div style="font-size:15.5px;line-height:1.6;">${renderRichText(c2.explain, state.lang)}</div>
        <div class="recipe-list">
          ${c2.recipe
            .map(
              (item, idx) => `
              <div class="recipe-item">
                <span class="recipe-num">${idx + 1}</span>
                <span>${renderRichText(item, state.lang)}</span>
              </div>
            `
            )
            .join('')}
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;gap:10px;">
        <button type="button" class="btn-chunky btn-secondary" data-action="teach-back">${txt.onboarding.back}</button>
        <button type="button" class="btn-chunky btn-emerald" data-action="teach-start-practice">${txt.lesson.teachReady}</button>
      </div>
    `;
  } else if (node.type === 'spot_flaw') {
    if ((lessonSession.spotStep || 1) === 1) {
      const qText = (node.question?.[state.lang] || node.question?.en || '');
      const opts = (node.options?.[state.lang] || node.options?.en || []);
      const optsHtml = opts
        .map((opt) => {
          let cls = '';
          if (lessonSession.checked) {
            if (opt.correct) cls = 'correct';
            else if (lessonSession.selectedOpt === opt.id) cls = 'wrong';
          } else if (lessonSession.selectedOpt === opt.id) {
            cls = 'selected';
          }
          return `
            <button type="button" class="option-btn ${cls}"
              data-action="select-opt" data-opt="${opt.id}"
              ${lessonSession.checked ? 'disabled' : ''}>
              ${escapeHtml(opt.text)}
            </button>
          `;
        })
        .join('');

      const feedbackHtml = lessonSession.checked
        ? `
          <div class="feedback-banner ${lessonSession.isCorrect ? 'ok' : 'bad'}">
            ${renderHumi(lessonSession.isCorrect ? 'celebrate' : 'oops', 56)}
            <div>
              <div style="font-weight:800;font-size:16px;margin-bottom:4px;">
                ${lessonSession.isCorrect ? txt.lesson.correctTitle : txt.lesson.wrongTitle}
              </div>
              <div style="font-size:14px;line-height:1.5;">${renderRichText(node.explanation?.[state.lang] || node.explanation?.en || '', state.lang)}</div>
            </div>
          </div>
        `
        : '';

      const footerBtn = !lessonSession.checked
        ? `<button type="button" class="btn-chunky btn-primary" data-action="check-spot" ${lessonSession.selectedOpt ? '' : 'disabled'}>${txt.lesson.checkAnswer}</button>`
        : `<button type="button" class="btn-chunky btn-emerald" data-action="go-spot-step2">${txt.lesson.goToStep2}</button>`;

      bodyHtml = `
        <div class="pill-badge">${txt.lesson.step1Pill}</div>
        <div class="lesson-question">${renderRichText(qText, state.lang)}</div>
        <div>${optsHtml}</div>
        ${feedbackHtml}
        <div style="display:flex;justify-content:flex-end;margin-top:20px;">${footerBtn}</div>
      `;
    } else {
      // Interactive Step 2: Tap-to-Upgrade It!
      const up = node.upgradeStep?.[state.lang] || node.upgradeStep?.en || { weakPrompt: '', weakReply: '', chips: [] };
      const chips = up.chips || [];
      const activeIds = lessonSession.upgradeChips || [];
      const activeChips = chips.filter((c) => activeIds.includes(c.id));
      const allLit = chips.length > 0 && activeChips.length >= chips.length;

      const promptPartsHtml =
        activeChips.length === 0
          ? escapeHtml(up.weakPrompt)
          : `${escapeHtml(up.weakPrompt)} ${activeChips.map((c) => `<span class="upgraded-highlight">${escapeHtml(c.addText)}</span>`).join(' ')}`;

      const currentReply =
        activeChips.length === 0
          ? up.weakReply
          : activeChips[activeChips.length - 1].replyBoost || up.weakReply;

      bodyHtml = `
        <div class="pill-badge" style="color:var(--emerald-dark);">${txt.lesson.step2Pill}</div>
        <div style="display:flex;align-items:center;gap:12px;margin:14px 0 12px;">
          ${renderHumi(allLit ? 'celebrate' : activeChips.length > 0 ? 'happy' : 'teach', 58)}
          <div style="font-size:16.5px;font-weight:800;line-height:1.45;">${escapeHtml(txt.lesson.upgradePromptGoal)}</div>
        </div>

        <div class="live-switch-box">
          <div class="live-switch-grid" style="margin-top:0;">
            ${chips
              .map(
                (ch) => `
                <button type="button" class="switch-chip ${activeIds.includes(ch.id) ? 'active' : ''}" data-action="toggle-spot-chip" data-id="${ch.id}">
                  ${activeIds.includes(ch.id) ? '✓ ' : ''}${escapeHtml(ch.label)}
                </button>
              `
              )
              .join('')}
          </div>

          <div class="before-after-grid" style="margin-top:8px;">
            <div class="ba-box">
              <div style="font-size:11.5px;font-weight:800;color:var(--blue);margin-bottom:6px;text-transform:uppercase;">${txt.lesson.livePromptLabel}</div>
              <div style="line-height:1.6;">${promptPartsHtml}</div>
            </div>
            <div class="ba-box ${allLit ? 'after' : 'before'}">
              <div style="font-size:11.5px;font-weight:800;color:${allLit ? 'var(--emerald-dark)' : 'var(--rose)'};margin-bottom:6px;text-transform:uppercase;">${txt.lesson.liveReplyLabel}</div>
              <div style="white-space:pre-line;line-height:1.55;">${escapeHtml(currentReply)}</div>
            </div>
          </div>
        </div>

        ${
          allLit
            ? `<div class="feedback-banner ok" style="margin-top:14px;">
                ${renderHumi('celebrate', 46)}
                <div style="font-weight:800;font-size:15px;">${escapeHtml(txt.lesson.upgradeReadyMsg)}</div>
              </div>`
            : `<div style="margin-top:12px;font-size:13px;font-weight:700;color:var(--text-muted);">
                ${escapeHtml(txt.lesson.upgradeNeedBoth.replace('{n}', String(activeChips.length)))}
              </div>`
        }

        <div style="display:flex;justify-content:flex-end;margin-top:18px;">
          <button type="button" class="btn-chunky btn-emerald" data-action="finish-node" ${allLit ? '' : 'disabled'}>
            ${txt.lesson.finishNode} (+${node.xp} XP)
          </button>
        </div>
      `;
    }
  } else if (node.type === 'prompt_blocks') {
    const blocks = (node.blocks?.[state.lang] || node.blocks?.en || []);
    const blockMap = Object.fromEntries(blocks.map((b) => [b.id, b]));
    const placedHtml = lessonSession.placedIds
      .map(
        (id) => `
        <button type="button" class="block-chip placed" data-action="remove-block" data-id="${id}" ${lessonSession.checked ? 'disabled' : ''}>
          ${escapeHtml(blockMap[id]?.text || '')}
        </button>
      `
      )
      .join('');

    const bankHtml = lessonSession.bankOrder
      .map((id) => {
        const used = lessonSession.placedIds.includes(id);
        return `
          <button type="button" class="block-chip" data-action="add-block" data-id="${id}" ${used || lessonSession.checked ? 'disabled' : ''}>
            ${escapeHtml(blockMap[id]?.text || '')}
          </button>
        `;
      })
      .join('');

    const feedbackHtml = lessonSession.checked
      ? `
        <div class="feedback-banner ${lessonSession.isCorrect ? 'ok' : 'bad'}">
          ${renderHumi(lessonSession.isCorrect ? 'celebrate' : 'oops', 56)}
          <div>
            <div style="font-weight:800;font-size:16px;margin-bottom:4px;">
              ${lessonSession.isCorrect ? txt.lesson.correctTitle : txt.lesson.wrongTitle}
            </div>
            <div style="font-size:14px;line-height:1.5;">${renderRichText(node.explanation?.[state.lang] || node.explanation?.en || '', state.lang)}</div>
          </div>
        </div>
      `
      : '';

    const footerHtml = !lessonSession.checked
      ? `
        <button type="button" class="btn-chunky btn-secondary" data-action="clear-blocks">${txt.lesson.resetBlocks}</button>
        <button type="button" class="btn-chunky btn-primary" data-action="check-blocks" ${lessonSession.placedIds.length ? '' : 'disabled'}>${txt.lesson.checkAnswer}</button>
      `
      : lessonSession.isCorrect
        ? `<button type="button" class="btn-chunky btn-emerald" data-action="finish-node">${txt.lesson.finishNode} (+${node.xp} XP)</button>`
        : `
          <button type="button" class="btn-chunky btn-secondary" data-action="retry-blocks">${txt.lesson.tryAgain}</button>
          <button type="button" class="btn-chunky btn-emerald" data-action="finish-node">${txt.lesson.completeAnyway}</button>
        `;

    bodyHtml = `
      <div class="pill-badge">${txt.learn.node2Tag}</div>
      <div class="lesson-question">${renderRichText(node.instruction?.[state.lang] || node.instruction?.en || '', state.lang)}</div>
      <div style="font-size:13px;font-weight:800;color:var(--text-secondary);">${txt.lesson.yourPromptLabel}</div>
      <div class="assembly-tray">${placedHtml || `<span style="color:var(--text-muted);font-size:13.5px;">${txt.lesson.tapBlocksHint}</span>`}</div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;">${bankHtml}</div>
      ${feedbackHtml}
      <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:20px;">${footerHtml}</div>
    `;
  } else {
    // Real Practice (n3)
    const starters = (node.starters?.[state.lang] || node.starters?.en || []);
    const criteria = (node.criteria?.[state.lang] || node.criteria?.en || []);
    const hasResult = Boolean(lessonSession.bossResult);

    bodyHtml = `
      <div class="pill-badge">${txt.learn.node3Tag} · +${node.xp} XP</div>
      <h2 style="margin:12px 0 10px;font-size:23px;font-weight:800;">${escapeHtml(node.title?.[state.lang] || node.title?.en || '')}</h2>
      <div class="boss-brief-box">
        <div style="font-size:15.5px;line-height:1.55;font-weight:600;">${renderRichText(node.brief?.[state.lang] || node.brief?.en || '', state.lang)}</div>
        <div style="font-size:12px;font-weight:800;color:var(--text-muted);margin-top:12px;text-transform:uppercase;">${txt.lesson.criteriaTitle}</div>
        <div class="criteria-list">
          ${criteria.map((c) => `<span class="criteria-tag">${escapeHtml(c)}</span>`).join('')}
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <span style="font-size:12.5px;font-weight:800;color:var(--text-secondary);">${txt.lesson.starterChips}</span>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <button type="button" class="magic-polish-btn" data-action="magic-polish" data-ctx="boss" ${lessonSession.polishing ? 'disabled' : ''}>
            🪄 ${lessonSession.polishing ? txt.lesson.magicPolishingBtn : txt.lesson.magicPolishBtn}
          </button>
          ${renderMicButton('boss')}
          <button type="button" class="btn-ghost" style="padding:5px 10px;font-size:12px;" data-action="toggle-hint">
            ${lessonSession.showHint ? txt.lesson.hideHint : txt.lesson.showHint}
          </button>
        </div>
      </div>

      <div class="starter-chips">
        ${starters.map((s) => `<button type="button" class="starter-chip" data-action="append-starter" data-text="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join('')}
      </div>

      ${lessonSession.showHint ? `<div class="humi-speech" style="margin-bottom:12px;">${renderRichText(node.hint?.[state.lang] || node.hint?.en || '', state.lang)}</div>` : ''}

      <div style="font-size:12.5px;font-weight:700;color:var(--blue);margin-bottom:8px;">${txt.lesson.promptRuleHint}</div>
      ${lessonSession.polishNote ? `<div class="polish-note-pill">✨ ${escapeHtml(lessonSession.polishNote)}</div>` : ''}
      ${renderFixChecklistHtml(lessonSession.bossResult, lessonSession.fixingChecklist)}
      <textarea id="boss-prompt-input" class="prompt-textarea"
        placeholder="${escapeHtml(txt.lesson.promptPlaceholder)}">${escapeHtml(lessonSession.bossPrompt)}</textarea>

      <div id="boss-typing-meter">${renderTypingMeterHtml(lessonSession.bossPrompt)}</div>

      <div style="display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;margin-top:14px;">
        <button type="button" class="btn-chunky btn-primary" data-action="run-boss" ${lessonSession.bossLoading ? 'disabled' : ''}>
          ${lessonSession.bossLoading ? txt.lesson.runningBoss : txt.lesson.runBoss}
        </button>
        ${
          hasResult
            ? `<button type="button" class="btn-chunky btn-emerald" data-action="finish-node">${txt.lesson.completeAnyway} (+${node.xp} XP)</button>`
            : ''
        }
      </div>

      ${lessonSession.bossError ? `<div class="feedback-banner bad">${escapeHtml(lessonSession.bossError)}</div>` : ''}
      ${renderBossResultBlock(
        lessonSession.bossResult,
        lessonSession.bossPrompt,
        lessonSession.prevBossScore,
        node.proPrompt?.[state.lang] || node.proPrompt?.en || '',
        node.proWhy?.[state.lang] || node.proWhy?.en || '',
        'boss'
      )}
    `;
  }

  return `
    <div class="modal-backdrop">
      <div class="lesson-modal" role="dialog" aria-modal="true">
        <div class="lesson-topbar">
          <button type="button" class="btn-ghost" data-action="close-lesson">${txt.lesson.exit}</button>
          <div class="lesson-bar-track"><div class="lesson-bar-fill" style="width:${pct}%"></div></div>
          ${
            isTeach
              ? `<button type="button" class="btn-ghost" data-action="skip-teach">${txt.lesson.skipTeach}</button>`
              : teach?.card1
                ? `<button type="button" class="btn-ghost" style="font-size:12px;" data-action="review-teach">💡 ${txt.lesson.reviewTips}</button>`
                : ''
          }
          <span class="hearts-pill">♥ ${state.hearts}</span>
        </div>
        <div style="font-size:12.5px;font-weight:700;color:var(--text-muted);margin-bottom:10px;">${txt.lesson.tapExplainHint}</div>
        ${bodyHtml}
      </div>
    </div>
  `;
}

// ============================================================================
// 9B. DAILY 60-SECOND RESCUE MODAL & UNIT COMPLETE TROPHY MODAL
// ============================================================================
function renderDailyFixModal() {
  if (!dailyFixSession) return '';
  const txt = t();
  const puzzle = DAILY_FIX_CHALLENGES[dailyFixSession.puzzleIdx % DAILY_FIX_CHALLENGES.length];
  const opts = puzzle.options[state.lang] || puzzle.options.en;
  const urgentCls = dailyFixSession.secondsLeft <= 12 && !dailyFixSession.checked ? 'urgent' : '';

  const optsHtml = opts
    .map((opt) => {
      let cls = '';
      if (dailyFixSession.checked) {
        if (opt.correct) cls = 'correct';
        else if (dailyFixSession.selectedOpt === opt.id) cls = 'wrong';
      } else if (dailyFixSession.selectedOpt === opt.id) {
        cls = 'selected';
      }
      return `
        <button type="button" class="option-btn ${cls}" data-action="select-daily-opt" data-opt="${opt.id}" ${dailyFixSession.checked || dailyFixSession.timedOut ? 'disabled' : ''}>
          ${escapeHtml(opt.text)}
        </button>
      `;
    })
    .join('');

  let outcomeHtml = '';
  if (dailyFixSession.timedOut && !dailyFixSession.checked) {
    outcomeHtml = `
      <div class="feedback-banner bad">
        ${renderHumi('oops', 52)}
        <div style="font-weight:800;">${escapeHtml(txt.lesson.dailyTimesUp)}</div>
      </div>
      <div style="display:flex;justify-content:flex-end;margin-top:16px;">
        <button type="button" class="btn-chunky btn-primary" data-action="retry-daily-fix">${txt.lesson.tryAgain}</button>
      </div>
    `;
  } else if (dailyFixSession.checked) {
    if (dailyFixSession.isCorrect) {
      outcomeHtml = `
        <div class="ba-box after" style="margin-top:14px;">
          <div style="font-size:12px;font-weight:800;color:var(--emerald-dark);margin-bottom:6px;text-transform:uppercase;">✨ ${txt.lesson.dailyTransformedLabel}</div>
          <div style="white-space:pre-line;font-weight:600;">${escapeHtml(puzzle.upgradedResult[state.lang])}</div>
          <div style="margin-top:8px;font-size:13px;color:var(--text-secondary);">💡 ${escapeHtml(puzzle.takeaway[state.lang])}</div>
        </div>
        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:18px;">
          <button type="button" class="btn-chunky btn-secondary" data-action="next-daily-fix">${txt.lesson.dailyNextPuzzle}</button>
          <button type="button" class="btn-chunky btn-emerald" data-action="close-daily-fix">${txt.lesson.dailyClaimBtn}</button>
        </div>
      `;
    } else {
      outcomeHtml = `
        <div class="feedback-banner bad">
          ${renderHumi('oops', 50)}
          <div style="font-weight:700;">${escapeHtml(puzzle.takeaway[state.lang])}</div>
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:16px;">
          <button type="button" class="btn-chunky btn-primary" data-action="retry-daily-fix">${txt.lesson.tryAgain}</button>
        </div>
      `;
    }
  }

  return `
    <div class="modal-backdrop">
      <div class="lesson-modal" role="dialog" aria-modal="true">
        <div class="lesson-topbar">
          <button type="button" class="btn-ghost" data-action="close-daily-fix">${txt.lesson.exit}</button>
          <span class="pill-badge">⚡ ${escapeHtml(puzzle.tag[state.lang])}</span>
          <span id="daily-timer-pill" class="timer-pill ${urgentCls}">⏱ ${txt.lesson.dailyTimeLeft.replace('{s}', dailyFixSession.secondsLeft)}</span>
        </div>

        <div style="display:flex;align-items:center;gap:12px;margin:10px 0 12px;">
          ${renderHumi(dailyFixSession.isCorrect ? 'celebrate' : 'thinking', 54)}
          <div style="font-size:15.5px;font-weight:700;line-height:1.45;">${escapeHtml(puzzle.scenario[state.lang])}</div>
        </div>

        <div class="before-after-grid" style="margin-bottom:16px;">
          <div class="ba-box before">
            <div style="font-size:11.5px;font-weight:800;color:var(--rose);margin-bottom:5px;text-transform:uppercase;">${txt.lesson.dailyBadLabel}</div>
            <div style="font-weight:700;">${escapeHtml(puzzle.badInput[state.lang])}</div>
          </div>
          <div class="ba-box">
            <div style="font-size:11.5px;font-weight:800;color:var(--amber-dark);margin-bottom:5px;text-transform:uppercase;">${txt.lesson.dailyProblemLabel}</div>
            <div>${escapeHtml(puzzle.badResult[state.lang])}</div>
          </div>
        </div>

        <div style="font-size:13.5px;font-weight:800;color:var(--blue);margin-bottom:10px;">${txt.lesson.dailyPickFix}</div>
        <div>${optsHtml}</div>
        ${outcomeHtml}
      </div>
    </div>
  `;
}

function renderUnitCompleteModal() {
  if (!unitCompleteModal) return '';
  const txt = t();
  return `
    <div class="modal-backdrop">
      <div class="lesson-modal trophy-modal-card" role="dialog" aria-modal="true">
        <div style="display:flex;justify-content:center;margin-bottom:10px;">
          ${renderHumi('celebrate', 96)}
        </div>
        <span class="pill-badge" style="color:var(--emerald-dark);">🏆 ${escapeHtml(txt.lesson.unitCompletePill.replace('{n}', String(unitCompleteModal.unitNumber)))}</span>
        <h2 style="margin:12px 0 8px;font-size:26px;font-weight:800;">
          ${escapeHtml(txt.lesson.unitCompleteTitle.replace('{title}', unitCompleteModal.unitTitle))}
        </h2>
        <p style="margin:0;font-size:15px;color:var(--text-secondary);line-height:1.55;">
          ${escapeHtml(txt.lesson.unitCompleteSub)}
        </p>
        <div class="trophy-reward-pill">✨ ${escapeHtml(txt.lesson.unitCompleteXp)}</div>
        <div>
          <button type="button" class="btn-chunky btn-emerald" style="width:100%;justify-content:center;" data-action="close-unit-complete">
            ${txt.lesson.unitCompleteNext}
          </button>
        </div>
      </div>
    </div>
  `;
}

// ============================================================================
// 10. TAP-TO-EXPLAIN POPOVER
// ============================================================================
function renderPopover() {
  if (!activePopoverTermId) return '';
  const item = GLOSSARY_MAP[activePopoverTermId];
  if (!item) return '';
  const txt = t();
  return `
    <div class="popover-backdrop" data-action="close-popover-backdrop">
      <div class="popover-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
          <span class="pill-badge">${item.category}</span>
          <button type="button" class="btn-ghost" data-action="close-popover">${txt.popover.close}</button>
        </div>
        <h3 style="margin:12px 0 8px;font-size:22px;font-weight:800;color:var(--blue);">${escapeHtml(item.term[state.lang])}</h3>
        <p style="margin:0;font-size:15.5px;line-height:1.55;">${escapeHtml(item.simple[state.lang])}</p>
        <div class="popover-subbox">
          <strong>${txt.popover.analogy}:</strong> ${escapeHtml(item.analogy[state.lang])}
        </div>
        <div class="popover-subbox">
          <strong>${txt.popover.example}:</strong> ${escapeHtml(item.example[state.lang])}
        </div>
      </div>
    </div>
  `;
}

// ============================================================================
// 11. BACKEND API HELPERS
// ============================================================================
async function postJson(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function callCoachApi({ prompt, goal, criteria, proPrompt, proWhy }) {
  return postJson('/api/coach', {
    prompt,
    goal: stripRichTokens(goal),
    persona: state.persona,
    lang: state.lang,
    criteria: criteria || [],
    proPrompt: proPrompt || '',
    proWhy: stripRichTokens(proWhy || '')
  });
}

// ============================================================================
// 12. VOICE INPUT (SPEAK-TO-HUMI)
// ============================================================================
function toggleVoiceMic(targetKey) {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    alert(
      state.lang === 'zh'
        ? '当前浏览器暂不支持语音输入，请在 Chrome/Safari 中使用或直接打字。'
        : 'Voice input is not supported in this browser—try Chrome/Safari or type your message.'
    );
    return;
  }

  if (activeMicTarget === targetKey && activeRecognition) {
    activeRecognition.stop();
    activeMicTarget = null;
    render();
    return;
  }

  if (activeRecognition) {
    try { activeRecognition.stop(); } catch {}
  }

  const rec = new SpeechRec();
  rec.lang = state.lang === 'zh' ? 'zh-CN' : 'en-US';
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  activeMicTarget = targetKey;
  activeRecognition = rec;
  playSound('tap', state.sound);
  render();

  rec.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript || '';
    if (transcript) {
      if (targetKey === 'boss' && lessonSession) {
        lessonSession.bossPrompt = lessonSession.bossPrompt ? `${lessonSession.bossPrompt.trim()} ${transcript}` : transcript;
      } else if (targetKey === 'playground') {
        playgroundState.prompt = playgroundState.prompt ? `${playgroundState.prompt.trim()} ${transcript}` : transcript;
      } else if (targetKey === 'glossary') {
        glossaryAskState.query = transcript;
      }
    }
    activeMicTarget = null;
    render();
  };
  rec.onerror = () => {
    activeMicTarget = null;
    render();
  };
  rec.onend = () => {
    activeMicTarget = null;
    render();
  };
  rec.start();
}

// ============================================================================
// 13. RENDER & EVENT LISTENERS
// ============================================================================
async function triggerBackgroundUnitPrefetch() {
  if (state.view !== 'app') return;
  const nextNum = getAllUnits().length + 1;
  if (nextNum > 20) return;
  const targetKey = `${nextNum}|${state.persona}|${state.level}|${state.customGoal}|${state.lang}`;
  if (unitPrefetchState.key === targetKey && (unitPrefetchState.unit || unitPrefetchState.inFlight)) return;

  unitPrefetchState = { key: targetKey, unit: null, inFlight: true };
  try {
    const existingTitles = getAllUnits().map((u) => u.title?.en || '');
    const res = await postJson('/api/generate-unit', {
      nextUnitNumber: nextNum,
      persona: state.persona,
      level: state.level,
      customGoal: state.customGoal,
      existingTitles,
      lang: state.lang
    });
    if (res.unit && unitPrefetchState.key === targetKey) {
      unitPrefetchState = { key: targetKey, unit: res.unit, inFlight: false };
      if (state.view === 'app' && state.tab === 'learn' && !lessonSession) {
        render();
      }
    } else {
      unitPrefetchState.inFlight = false;
    }
  } catch {
    unitPrefetchState.inFlight = false;
  }
}

async function runFollowupRequest(ctx, replyText) {
  const isPg = ctx === 'playground';
  const cleanText = String(replyText || '').trim();
  if (!cleanText) return;

  const origPrompt = isPg ? playgroundState.prompt : lessonSession?.bossPrompt || '';
  const firstOut = isPg ? playgroundState.result?.aiOutput || '' : lessonSession?.bossResult?.aiOutput || '';
  const prevThread = isPg ? [...(playgroundState.followups || [])] : [...(lessonSession?.followups || [])];

  if (isPg) {
    playgroundState.followups = [...prevThread, { role: 'user', content: cleanText }];
    playgroundState.followupInput = '';
    playgroundState.followupLoading = true;
  } else if (lessonSession) {
    lessonSession.followups = [...prevThread, { role: 'user', content: cleanText }];
    lessonSession.followupInput = '';
    lessonSession.followupLoading = true;
  }
  playSound('tap', state.sound);
  render();

  try {
    const res = await postJson('/api/quick-ai', {
      mode: 'followup',
      originalPrompt: origPrompt,
      firstAiOutput: firstOut,
      history: prevThread,
      userReply: cleanText,
      persona: state.persona,
      lang: state.lang
    });
    const botReply = res.reply || '';
    if (isPg) {
      playgroundState.followups = [...playgroundState.followups, { role: 'assistant', content: botReply }];
    } else if (lessonSession) {
      lessonSession.followups = [...lessonSession.followups, { role: 'assistant', content: botReply }];
    }
    playSound('correct', state.sound);
  } catch {
    // Keep user bubble visible cleanly
  } finally {
    if (isPg) playgroundState.followupLoading = false;
    else if (lessonSession) lessonSession.followupLoading = false;
    render();
  }
}

function render() {
  applyTheme();
  const appEl = document.getElementById('app');
  const modalEl = document.getElementById('modal-root');
  const popEl = document.getElementById('popover-root');

  if (state.view === 'landing') {
    appEl.innerHTML = renderLanding();
  } else if (state.view === 'onboarding') {
    appEl.innerHTML = renderOnboarding();
  } else {
    appEl.innerHTML = renderAppShell();
    triggerBackgroundUnitPrefetch();
  }

  modalEl.innerHTML = state.view === 'app'
    ? (renderDailyFixModal() || renderUnitCompleteModal() || renderLessonModal())
    : '';
  popEl.innerHTML = renderPopover();
}

function openNode(unitId, nodeId) {
  playSound('tap', state.sound);
  const unit = getUnitForPersona(unitId, state.persona, state.customUnits);
  const node = unit.nodesList.find((n) => n.id === nodeId);
  if (!node) return;

  let bankOrder = [];
  if (node.type === 'prompt_blocks') {
    const blocks = node.blocks?.[state.lang] || node.blocks?.en || [];
    bankOrder = blocks.map((b) => b.id).sort(() => Math.random() - 0.5);
  }

  const seenIntros = state.seenUnitIntros || [];
  const shouldAutoTeach = Boolean(unit.teachIntro && node.type === 'spot_flaw' && !seenIntros.includes(unitId));

  lessonSession = {
    unitId,
    nodeId,
    phase: shouldAutoTeach ? 'teach1' : 'practice',
    spotStep: 1,
    upgradeChips: [],
    activeSwitches: [],
    selectedOpt: null,
    checked: false,
    isCorrect: false,
    placedIds: [],
    bankOrder,
    showHint: false,
    bossPrompt: '',
    prevBossScore: null,
    bossLoading: false,
    bossResult: null,
    bossError: null,
    fixingChecklist: false,
    showReplyCompare: false,
    polishing: false,
    polishNote: '',
    followupInput: '',
    followupLoading: false,
    followups: []
  };
  render();
}

document.addEventListener('input', (e) => {
  if (e.target.id === 'ob-name-input') {
    state.name = e.target.value;
    saveState();
  } else if (e.target.id === 'ob-goal-input') {
    state.customGoal = e.target.value;
    saveState();
  } else if (e.target.id === 'prof-goal') {
    state.customGoal = e.target.value;
    saveState();
  } else if (e.target.id === 'hero-live-input') {
    heroState.liveInput = e.target.value;
  } else if (e.target.id === 'boss-prompt-input' && lessonSession) {
    lessonSession.bossPrompt = e.target.value;
    refreshTypingMeter('boss-typing-meter', lessonSession.bossPrompt);
  } else if (e.target.id === 'followup-input-boss' && lessonSession) {
    lessonSession.followupInput = e.target.value;
  } else if (e.target.id === 'followup-input-playground') {
    playgroundState.followupInput = e.target.value;
  } else if (e.target.id === 'pg-goal') {
    playgroundState.goal = e.target.value;
  } else if (e.target.id === 'pg-prompt') {
    playgroundState.prompt = e.target.value;
    refreshTypingMeter('pg-typing-meter', playgroundState.prompt);
  } else if (e.target.id === 'ask-humi-input') {
    glossaryAskState.query = e.target.value;
  } else if (e.target.id === 'glossary-search') {
    glossaryFilter.query = e.target.value;
    glossaryFilter.limit = 12;
    render();
    const el = document.getElementById('glossary-search');
    if (el) {
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    }
  }
});

document.addEventListener('change', (e) => {
  const action = e.target.dataset.action;
  if (action === 'change-persona') {
    state.persona = e.target.value;
    saveState();
    render();
  } else if (action === 'change-level') {
    state.level = e.target.value;
    saveState();
    render();
  }
});

document.addEventListener('click', async (e) => {
  const termBtn = e.target.closest('.glossary-term');
  if (termBtn) {
    const termId = termBtn.dataset.term;
    if (GLOSSARY_MAP[termId]) {
      playSound('tap', state.sound);
      activePopoverTermId = termId;
      if (!state.glossaryTaps.includes(termId)) {
        state.glossaryTaps.push(termId);
        saveState();
      }
      render();
    }
    return;
  }

  const target = e.target.closest('[data-action]');
  if (!target) return;
  const action = target.dataset.action;

  if (action === 'close-popover') {
    activePopoverTermId = null;
    render();
  } else if (action === 'close-popover-backdrop') {
    if (e.target.classList.contains('popover-backdrop')) {
      activePopoverTermId = null;
      render();
    }
  } else if (action === 'toggle-theme') {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    render();
  } else if (action === 'set-theme') {
    state.theme = target.dataset.val;
    saveState();
    render();
  } else if (action === 'toggle-lang') {
    state.lang = state.lang === 'en' ? 'zh' : 'en';
    state.switchedLang = true;
    saveState();
    render();
  } else if (action === 'set-lang') {
    state.lang = target.dataset.val;
    state.switchedLang = true;
    saveState();
    render();
  } else if (action === 'toggle-sound') {
    state.sound = !state.sound;
    saveState();
    render();
  } else if (action === 'go-landing') {
    state.view = 'landing';
    saveState();
    render();
  } else if (action === 'start-onboarding') {
    playSound('tap', state.sound);
    state.view = 'onboarding';
    state.onboardingStep = 1;
    saveState();
    render();
  } else if (action === 'continue-learning') {
    playSound('tap', state.sound);
    state.view = 'app';
    state.tab = 'learn';
    saveState();
    render();
  } else if (action === 'ob-next') {
    playSound('tap', state.sound);
    if (state.onboardingStep === 1 && !state.name.trim()) {
      state.name = state.lang === 'zh' ? '探索者' : 'Friend';
    }
    state.onboardingStep = Math.min(3, state.onboardingStep + 1);
    saveState();
    render();
  } else if (action === 'ob-back') {
    state.onboardingStep = Math.max(1, state.onboardingStep - 1);
    saveState();
    render();
  } else if (action === 'ob-persona') {
    playSound('tap', state.sound);
    state.persona = target.dataset.val;
    saveState();
    render();
  } else if (action === 'ob-level') {
    playSound('tap', state.sound);
    state.level = target.dataset.val;
    saveState();
    render();
  } else if (action === 'ob-finish') {
    playSound('complete', state.sound);
    state.hasProfile = true;
    state.view = 'app';
    state.tab = 'learn';
    saveState();
    render();
  } else if (action === 'switch-tab') {
    playSound('tap', state.sound);
    state.tab = target.dataset.tab;
    saveState();
    render();
  } else if (action === 'open-chest') {
    const cid = target.dataset.chest;
    if (cid && !state.openedChests.includes(cid)) {
      state.openedChests.push(cid);
      state.xp += 15;
      playSound('complete', state.sound);
      launchConfetti();
      saveState();
      render();
    }
  } else if (action === 'poke-hero-humi') {
    heroState.humiMoodIdx = (heroState.humiMoodIdx + 1) % 4;
    playSound('correct', state.sound);
    render();
  } else if (action === 'hero-mode') {
    playSound('tap', state.sound);
    heroState.mode = target.dataset.mode || 'flip';
    render();
    if (heroState.mode === 'live') {
      const el = document.getElementById('hero-live-input');
      if (el) el.focus();
    }
  } else if (action === 'hero-scen') {
    playSound('tap', state.sound);
    heroState.scenIdx = Number(target.dataset.idx) || 0;
    heroState.switches = ['s1'];
    render();
  } else if (action === 'hero-toggle-sw') {
    const sid = target.dataset.id;
    const cur = heroState.switches || [];
    const next = cur.includes(sid) ? cur.filter((x) => x !== sid) : [...cur, sid];
    heroState.switches = next;
    playSound(next.length >= 3 ? 'complete' : 'tap', state.sound);
    if (next.length >= 3) launchConfetti();
    render();
  } else if (action === 'run-hero-live') {
    const q = (heroState.liveInput || '').trim();
    if (!q) return;
    heroState.liveLoading = true;
    playSound('tap', state.sound);
    render();
    try {
      const res = await postJson('/api/quick-ai', {
        mode: 'mini_test',
        prompt: q,
        persona: state.persona,
        lang: state.lang
      });
      heroState.liveResult = res;
      playSound(res.score >= 75 ? 'complete' : 'correct', state.sound);
    } catch {
      heroState.liveResult = null;
    } finally {
      heroState.liveLoading = false;
      render();
    }
  } else if (action === 'magic-polish') {
    const ctx = target.dataset.ctx;
    const isPg = ctx === 'playground';
    const draft = isPg ? playgroundState.prompt : lessonSession?.bossPrompt || '';
    const unit = !isPg && lessonSession ? getUnitForPersona(lessonSession.unitId, state.persona, state.customUnits) : null;
    const node = unit ? unit.nodesList.find((n) => n.id === lessonSession.nodeId) : null;
    const goal = isPg
      ? playgroundState.goal
      : stripRichTokens(node?.brief?.[state.lang] || node?.brief?.en || '');

    if (isPg) playgroundState.polishing = true;
    else if (lessonSession) lessonSession.polishing = true;
    playSound('tap', state.sound);
    render();

    try {
      const res = await postJson('/api/quick-ai', {
        mode: 'polish',
        draft,
        goal,
        persona: state.persona,
        lang: state.lang
      });
      if (res.upgradedPrompt) {
        if (isPg) {
          playgroundState.prompt = res.upgradedPrompt;
          playgroundState.polishNote = res.whatChanged || '';
        } else if (lessonSession) {
          lessonSession.bossPrompt = res.upgradedPrompt;
          lessonSession.polishNote = res.whatChanged || '';
        }
        playSound('complete', state.sound);
      }
    } catch {
      // Ignore transient errors cleanly
    } finally {
      if (isPg) playgroundState.polishing = false;
      else if (lessonSession) lessonSession.polishing = false;
      render();
    }
  } else if (action === 'followup-chip') {
    const ctx = target.dataset.ctx;
    const chipTxt = target.dataset.text || '';
    await runFollowupRequest(ctx, chipTxt);
  } else if (action === 'send-followup') {
    const ctx = target.dataset.ctx;
    const val = ctx === 'playground' ? playgroundState.followupInput : lessonSession?.followupInput || '';
    await runFollowupRequest(ctx, val);
  } else if (action === 'generate-unit') {
    const nextNum = getAllUnits().length + 1;
    const expectedKey = `${nextNum}|${state.persona}|${state.level}|${state.customGoal}|${state.lang}`;
    if (unitPrefetchState.unit && unitPrefetchState.key === expectedKey) {
      state.customUnits = [...(state.customUnits || []), unitPrefetchState.unit];
      unitPrefetchState = { key: '', unit: null, inFlight: false };
      saveState();
      playSound('complete', state.sound);
      launchConfetti();
      render();
      return;
    }
    unitGenState.loading = true;
    unitGenState.error = null;
    playSound('tap', state.sound);
    render();
    try {
      const existingTitles = getAllUnits().map((u) => u.title?.en || '');
      const res = await postJson('/api/generate-unit', {
        nextUnitNumber: nextNum,
        persona: state.persona,
        level: state.level,
        customGoal: state.customGoal,
        existingTitles,
        lang: state.lang
      });
      if (res.unit) {
        state.customUnits = [...(state.customUnits || []), res.unit];
        unitPrefetchState = { key: '', unit: null, inFlight: false };
        saveState();
        playSound('complete', state.sound);
        launchConfetti();
      } else {
        unitGenState.error = res.error || 'Could not generate a new unit right now.';
      }
    } catch (err) {
      unitGenState.error = `Could not generate unit (${err.message}).`;
    } finally {
      unitGenState.loading = false;
      render();
    }
  } else if (action === 'open-node') {
    openNode(target.dataset.unit, target.dataset.node);
  } else if (action === 'toggle-teach-switch' && lessonSession) {
    playSound('tap', state.sound);
    const sid = target.dataset.id;
    const cur = lessonSession.activeSwitches || [];
    lessonSession.activeSwitches = cur.includes(sid) ? cur.filter((x) => x !== sid) : [...cur, sid];
    render();
  } else if (action === 'teach-next' && lessonSession) {
    playSound('tap', state.sound);
    lessonSession.phase = 'teach2';
    render();
  } else if (action === 'teach-back' && lessonSession) {
    lessonSession.phase = 'teach1';
    render();
  } else if ((action === 'teach-start-practice' || action === 'skip-teach') && lessonSession) {
    playSound('tap', state.sound);
    if (!(state.seenUnitIntros || []).includes(lessonSession.unitId)) {
      state.seenUnitIntros = [...(state.seenUnitIntros || []), lessonSession.unitId];
      saveState();
    }
    lessonSession.phase = 'practice';
    render();
  } else if (action === 'review-teach' && lessonSession) {
    playSound('tap', state.sound);
    lessonSession.phase = 'teach1';
    render();
  } else if (action === 'close-lesson') {
    lessonSession = null;
    render();
  } else if (action === 'select-opt' && lessonSession && !lessonSession.checked) {
    playSound('tap', state.sound);
    lessonSession.selectedOpt = target.dataset.opt;
    render();
  } else if (action === 'check-spot' && lessonSession) {
    const unit = getUnitForPersona(lessonSession.unitId, state.persona, state.customUnits);
    const node = unit.nodesList.find((n) => n.id === lessonSession.nodeId);
    const opts = node.options?.[state.lang] || node.options?.en || [];
    const chosen = opts.find((o) => o.id === lessonSession.selectedOpt);
    lessonSession.checked = true;
    lessonSession.isCorrect = Boolean(chosen?.correct);
    if (lessonSession.isCorrect) {
      playSound('correct', state.sound);
    } else {
      playSound('wrong', state.sound);
      state.hearts = Math.max(1, state.hearts - 1);
      saveState();
    }
    render();
  } else if (action === 'go-spot-step2' && lessonSession) {
    playSound('tap', state.sound);
    lessonSession.spotStep = 2;
    lessonSession.upgradeChips = [];
    render();
  } else if (action === 'toggle-spot-chip' && lessonSession) {
    const cid = target.dataset.id;
    const cur = lessonSession.upgradeChips || [];
    const next = cur.includes(cid) ? cur.filter((x) => x !== cid) : [...cur, cid];
    lessonSession.upgradeChips = next;
    playSound(next.length >= 2 ? 'correct' : 'tap', state.sound);
    render();
  } else if (action === 'open-daily-fix') {
    playSound('tap', state.sound);
    const pIdx = state.nextDailyPuzzleIdx || 0;
    dailyFixSession = {
      puzzleIdx: pIdx,
      secondsLeft: 60,
      selectedOpt: null,
      checked: false,
      isCorrect: false,
      timedOut: false
    };
    render();
    startDailyTimer();
  } else if (action === 'select-daily-opt' && dailyFixSession && !dailyFixSession.checked && !dailyFixSession.timedOut) {
    const optId = target.dataset.opt;
    const puzzle = DAILY_FIX_CHALLENGES[dailyFixSession.puzzleIdx % DAILY_FIX_CHALLENGES.length];
    const opts = puzzle.options[state.lang] || puzzle.options.en;
    const chosen = opts.find((o) => o.id === optId);
    dailyFixSession.selectedOpt = optId;
    dailyFixSession.checked = true;
    dailyFixSession.isCorrect = Boolean(chosen?.correct);
    stopDailyTimer();

    if (dailyFixSession.isCorrect) {
      const today = getTodayStr();
      const firstToday = state.lastDailyFixDate !== today;
      state.xp += firstToday ? 20 : 5;
      state.lastDailyFixDate = today;
      state.dailyFixesWon = (state.dailyFixesWon || 0) + 1;
      state.nextDailyPuzzleIdx = ((state.nextDailyPuzzleIdx || 0) + 1) % DAILY_FIX_CHALLENGES.length;
      restoreHeart(1);
      markDailyActivity();
      saveState();
      playSound('complete', state.sound);
      launchConfetti();
    } else {
      state.hearts = Math.max(1, state.hearts - 1);
      saveState();
      playSound('wrong', state.sound);
    }
    render();
  } else if (action === 'retry-daily-fix' && dailyFixSession) {
    playSound('tap', state.sound);
    dailyFixSession.secondsLeft = 60;
    dailyFixSession.selectedOpt = null;
    dailyFixSession.checked = false;
    dailyFixSession.isCorrect = false;
    dailyFixSession.timedOut = false;
    render();
    startDailyTimer();
  } else if (action === 'next-daily-fix') {
    playSound('tap', state.sound);
    const nextIdx = ((dailyFixSession?.puzzleIdx ?? 0) + 1) % DAILY_FIX_CHALLENGES.length;
    state.nextDailyPuzzleIdx = nextIdx;
    saveState();
    dailyFixSession = {
      puzzleIdx: nextIdx,
      secondsLeft: 60,
      selectedOpt: null,
      checked: false,
      isCorrect: false,
      timedOut: false
    };
    render();
    startDailyTimer();
  } else if (action === 'close-daily-fix') {
    stopDailyTimer();
    dailyFixSession = null;
    render();
  } else if (action === 'close-unit-complete') {
    playSound('tap', state.sound);
    unitCompleteModal = null;
    render();
  } else if (action === 'coach-fix-retry') {
    playSound('tap', state.sound);
    const ctx = target.dataset.ctx;
    if (ctx === 'playground') {
      playgroundState.fixingChecklist = true;
      render();
      const el = document.getElementById('pg-prompt');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    } else if (lessonSession) {
      lessonSession.fixingChecklist = true;
      render();
      const el = document.getElementById('boss-prompt-input');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    }
  } else if (action === 'toggle-reply-compare') {
    playSound('tap', state.sound);
    const ctx = target.dataset.ctx;
    if (ctx === 'playground') {
      playgroundState.showReplyCompare = !playgroundState.showReplyCompare;
    } else if (lessonSession) {
      lessonSession.showReplyCompare = !lessonSession.showReplyCompare;
    }
    render();
  } else if (action === 'add-block' && lessonSession && !lessonSession.checked) {
    playSound('tap', state.sound);
    const id = target.dataset.id;
    if (!lessonSession.placedIds.includes(id)) {
      lessonSession.placedIds.push(id);
      render();
    }
  } else if (action === 'remove-block' && lessonSession && !lessonSession.checked) {
    playSound('tap', state.sound);
    const id = target.dataset.id;
    lessonSession.placedIds = lessonSession.placedIds.filter((x) => x !== id);
    render();
  } else if (action === 'clear-blocks' && lessonSession) {
    lessonSession.placedIds = [];
    render();
  } else if (action === 'retry-blocks' && lessonSession) {
    lessonSession.checked = false;
    lessonSession.isCorrect = false;
    lessonSession.placedIds = [];
    render();
  } else if (action === 'check-blocks' && lessonSession) {
    const unit = getUnitForPersona(lessonSession.unitId, state.persona, state.customUnits);
    const node = unit.nodesList.find((n) => n.id === lessonSession.nodeId);
    const expected = node.answerOrder || [];
    const ok =
      lessonSession.placedIds.length === expected.length &&
      expected.every((id, i) => lessonSession.placedIds[i] === id);
    lessonSession.checked = true;
    lessonSession.isCorrect = ok;
    if (ok) {
      playSound('correct', state.sound);
    } else {
      playSound('wrong', state.sound);
      state.hearts = Math.max(1, state.hearts - 1);
      saveState();
    }
    render();
  } else if (action === 'toggle-hint' && lessonSession) {
    lessonSession.showHint = !lessonSession.showHint;
    render();
  } else if (action === 'append-starter' && lessonSession) {
    playSound('tap', state.sound);
    const txtAdd = target.dataset.text || '';
    lessonSession.bossPrompt = lessonSession.bossPrompt
      ? `${lessonSession.bossPrompt.trim()} ${txtAdd}`
      : txtAdd;
    render();
  } else if (action === 'run-boss' && lessonSession) {
    if (!lessonSession.bossPrompt.trim()) {
      lessonSession.bossError = state.lang === 'zh' ? '请先写一句话再试一试！' : 'Write a message first before running!';
      render();
      return;
    }
    const unit = getUnitForPersona(lessonSession.unitId, state.persona, state.customUnits);
    const node = unit.nodesList.find((n) => n.id === lessonSession.nodeId);
    if (lessonSession.bossResult) {
      lessonSession.prevBossScore = lessonSession.bossResult.score;
    }
    lessonSession.bossLoading = true;
    lessonSession.bossError = null;
    render();
    try {
      const result = await callCoachApi({
        prompt: lessonSession.bossPrompt,
        goal: node.brief?.[state.lang] || node.brief?.en || '',
        criteria: node.criteria?.[state.lang] || node.criteria?.en || [],
        proPrompt: node.proPrompt?.[state.lang] || node.proPrompt?.en || '',
        proWhy: node.proWhy?.[state.lang] || node.proWhy?.en || ''
      });
      lessonSession.bossResult = result;
      lessonSession.fixingChecklist = false;
      lessonSession.polishNote = '';
      lessonSession.followups = [];
      state.bossScores[node.id] = Math.max(state.bossScores[node.id] || 0, result.score || 0);
      if (result.score >= 80) restoreHeart(1);
      markDailyActivity();
      saveState();
      if (result.score >= 70) {
        playSound('complete', state.sound);
        launchConfetti();
      } else {
        playSound('wrong', state.sound);
      }
    } catch (err) {
      lessonSession.bossError = `Could not connect right now (${err.message}).`;
    } finally {
      lessonSession.bossLoading = false;
      render();
    }
  } else if (action === 'finish-node' && lessonSession) {
    const unit = getUnitForPersona(lessonSession.unitId, state.persona, state.customUnits);
    const node = unit.nodesList.find((n) => n.id === lessonSession.nodeId);
    if (!state.completedNodes.includes(node.id)) {
      state.completedNodes.push(node.id);
      state.xp += node.xp;
    } else {
      state.xp += 5;
    }
    restoreHeart(1);
    markDailyActivity();

    const allThreeDone = unit.nodesList.every((n) => state.completedNodes.includes(n.id));
    const celebrated = state.completedUnitsCelebrated || [];
    if (allThreeDone && !celebrated.includes(unit.id)) {
      state.completedUnitsCelebrated = [...celebrated, unit.id];
      state.xp += 25;
      state.hearts = 5;
      unitCompleteModal = {
        unitId: unit.id,
        unitNumber: unit.number,
        unitTitle: unit.title?.[state.lang] || unit.title?.en || `Unit ${unit.number}`
      };
    }

    playSound('complete', state.sound);
    launchConfetti();
    lessonSession = null;
    saveState();
    render();
  } else if (action === 'pg-starter') {
    const found = PLAYGROUND_STARTERS.find((s) => s.id === target.dataset.id);
    if (found) {
      playSound('tap', state.sound);
      playgroundState.goal = found.goal[state.lang];
      playgroundState.prompt = found.prompt[state.lang];
      playgroundState.prevScore = null;
      playgroundState.result = null;
      playgroundState.error = null;
      playgroundState.fixingChecklist = false;
      playgroundState.showReplyCompare = false;
      render();
    }
  } else if (action === 'pg-run') {
    if (!playgroundState.prompt.trim()) {
      playgroundState.error = state.lang === 'zh' ? '请先写下一句话！' : 'Please write a message first!';
      render();
      return;
    }
    if (playgroundState.result) {
      playgroundState.prevScore = playgroundState.result.score;
    }
    playgroundState.loading = true;
    playgroundState.error = null;
    render();
    try {
      const res = await callCoachApi({
        prompt: playgroundState.prompt,
        goal: playgroundState.goal,
        criteria:
          state.lang === 'zh'
            ? ['说清背景与对象', '语气礼貌与自然', '清楚的限制与细节']
            : ['Clear Who & Why', 'Polite & Natural Tone', 'Helpful Limits & Details']
      });
      playgroundState.result = res;
      playgroundState.fixingChecklist = false;
      playgroundState.polishNote = '';
      playgroundState.followups = [];
      markDailyActivity();
      if (res.score >= 80) {
        state.bossScores['playground'] = Math.max(state.bossScores['playground'] || 0, res.score);
        state.xp += 15;
        restoreHeart(1);
        saveState();
        launchConfetti();
        playSound('complete', state.sound);
      } else {
        saveState();
        playSound(res.score >= 70 ? 'correct' : 'wrong', state.sound);
      }
    } catch (err) {
      playgroundState.error = `Could not connect right now (${err.message}).`;
    } finally {
      playgroundState.loading = false;
      render();
    }
  } else if (action === 'save-pocket') {
    const text = target.dataset.text || '';
    if (text && !(state.promptPocket || []).some((p) => p.text === text)) {
      state.promptPocket = [{ id: `pk_${Date.now()}`, text }, ...(state.promptPocket || [])];
      playSound('correct', state.sound);
      saveState();
      render();
    }
  } else if (action === 'remove-pocket') {
    const id = target.dataset.id;
    state.promptPocket = (state.promptPocket || []).filter((p) => p.id !== id);
    saveState();
    render();
  } else if (action === 'copy-text') {
    const text = target.dataset.text || '';
    const id = target.dataset.id || '';
    try {
      await navigator.clipboard.writeText(text);
    } catch {}
    copyFeedbackId = id;
    playSound('tap', state.sound);
    render();
    setTimeout(() => {
      if (copyFeedbackId === id) {
        copyFeedbackId = '';
        render();
      }
    }, 1500);
  } else if (action === 'toggle-mic') {
    toggleVoiceMic(target.dataset.target);
  } else if (action === 'ask-humi') {
    if (!glossaryAskState.query.trim()) return;
    glossaryAskState.loading = true;
    glossaryAskState.error = null;
    playSound('tap', state.sound);
    render();
    try {
      const res = await postJson('/api/ask-glossary', {
        mode: 'ask',
        question: glossaryAskState.query,
        persona: state.persona,
        customGoal: state.customGoal,
        lang: state.lang
      });
      glossaryAskState.result = res;
      playSound('complete', state.sound);
    } catch (err) {
      glossaryAskState.error = `Could not ask Humi right now (${err.message}).`;
    } finally {
      glossaryAskState.loading = false;
      render();
    }
  } else if (action === 'deep-dive-term') {
    const termId = target.dataset.term;
    const item = GLOSSARY_MAP[termId];
    if (!item) return;
    glossaryDeepDive[termId] = { loading: true };
    render();
    try {
      const res = await postJson('/api/ask-glossary', {
        mode: 'deep_dive',
        term: item.term[state.lang],
        persona: state.persona,
        customGoal: state.customGoal,
        lang: state.lang
      });
      glossaryDeepDive[termId] = { loading: false, example: res.example || '', tip: res.tip || '' };
      playSound('correct', state.sound);
    } catch {
      glossaryDeepDive[termId] = { loading: false, example: 'Try practicing this word in the Practice tab!' };
    }
    render();
  } else if (action === 'glossary-cat') {
    glossaryFilter.category = target.dataset.cat;
    glossaryFilter.limit = 12;
    render();
  } else if (action === 'glossary-more') {
    playSound('tap', state.sound);
    glossaryFilter.limit += 12;
    render();
  } else if (action === 'reset-all') {
    stopDailyTimer();
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('huma_state_v2');
    state = structuredClone(DEFAULT_STATE);
    lessonSession = null;
    dailyFixSession = null;
    unitCompleteModal = null;
    playgroundState = {
      goal: '',
      prompt: '',
      loading: false,
      prevScore: null,
      result: null,
      error: null,
      fixingChecklist: false,
      showReplyCompare: false,
      polishing: false,
      polishNote: '',
      followupInput: '',
      followupLoading: false,
      followups: []
    };
    unitPrefetchState = { key: '', unit: null, inFlight: false };
    glossaryFilter = { query: '', category: 'all', limit: 12 };
    glossaryAskState = { query: '', loading: false, result: null, error: null };
    glossaryDeepDive = {};
    render();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (activePopoverTermId) {
      activePopoverTermId = null;
      render();
    } else if (dailyFixSession) {
      stopDailyTimer();
      dailyFixSession = null;
      render();
    } else if (unitCompleteModal) {
      unitCompleteModal = null;
      render();
    } else if (lessonSession) {
      lessonSession = null;
      render();
    }
  } else if (e.key === 'Enter') {
    if (e.target.id === 'ob-name-input' || e.target.id === 'ob-goal-input') {
      e.preventDefault();
      const nextBtn = document.querySelector('[data-action="ob-next"]');
      if (nextBtn) nextBtn.click();
    } else if (e.target.id === 'ask-humi-input') {
      e.preventDefault();
      const askBtn = document.querySelector('[data-action="ask-humi"]');
      if (askBtn && !askBtn.disabled) askBtn.click();
    } else if (e.target.id === 'hero-live-input') {
      e.preventDefault();
      const heroBtn = document.querySelector('[data-action="run-hero-live"]');
      if (heroBtn && !heroBtn.disabled) heroBtn.click();
    } else if (e.target.id === 'followup-input-boss' || e.target.id === 'followup-input-playground') {
      e.preventDefault();
      const ctx = e.target.id.endsWith('playground') ? 'playground' : 'boss';
      const fBtn = document.querySelector(`[data-action="send-followup"][data-ctx="${ctx}"]`);
      if (fBtn && !fBtn.disabled) fBtn.click();
    }
  }
});

// Boot
render();
