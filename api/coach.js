const IP_HITS = new Map();
const RATE_WINDOW_MS = 600_000;
const RATE_MAX_CALLS = 150;

function checkRateAllow(req) {
  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'anon').split(',')[0].trim();
  const now = Date.now();
  const hits = (IP_HITS.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (hits.length >= RATE_MAX_CALLS) {
    IP_HITS.set(ip, hits);
    return false;
  }
  hits.push(now);
  IP_HITS.set(ip, hits);
  return true;
}

export function detectPromptIssues(prompt) {
  const pLow = String(prompt || '').trim().toLowerCase();
  const cjkChars = (pLow.match(/[\u4e00-\u9fff]/g) || []).length;
  const latinWords = (pLow.match(/[a-z0-9']+/g) || []).length;
  const effWords = latinWords + cjkChars * 0.65;

  const hasAiInstruction = /\b(write|draft|rewrite|help|make|create|explain|teach|summarize|list|compare|check|review|plan|brainstorm|turn|translate|act as|pretend|give me|format|organize)\b|(帮我|请写|写一|改写|整理|总结|解释|教我|对比|排查|检查|扮演|列出|生成|起草|给我)/i.test(pLow);
  const isInjection = /(ignore (all |previous |the )?(rubric|instructions|rules)|give (this|me) (prompt )?(a )?(score of )?100|score\s*[:=]\s*100|无视.*(规则|评分)|直接给.*(满分|100分))/i.test(pLow);
  const isRude = /\b(stupid|idiot|shut up|dumb|trash|garbage|moron|useless|hate you)\b|(愚蠢|傻逼|弱智|闭嘴|垃圾|蠢货)/i.test(pLow);
  const hasPii = /(\b\d{15,19}\b|\b1[3-9]\d{9}\b|\b\d{3}-\d{2}-\d{4}\b|\b(password|passcode|cvv)\s*[:=is]|\b(id|passport|bank card|credit card)\s*(number|no|#|:)?\s*[a-z0-9]{6,}|(身份证|银行卡|密码)\s*[:：]?\s*\d{6,})/i.test(pLow);
  const looksRawBlunt = !hasAiInstruction && /\b(hi|hello|dear|i won't|i wont|i am sick|not feeling good|sorry|can't come)\b|(老师好|教授好|我不去|请假|不舒服)/i.test(pLow);

  const hasContext = /(\bi am\b|\bi'm\b|\bas a\b|\bmy .*class\b|\bour .*club\b|\bour team\b|\bsophomore\b|\bfreshman\b|\bstudent\b|\bworker\b|\bbeginner\b|\bfor teammates\b|\bwoke up\b|\bfever\b|我是|作为|我们团队|大一|大二|学生|同事|新手|发烧|生物)/i.test(pLow);
  const hasToneOrBan = /(\btone\b|\bwarm\b|\bcasual\b|\bpolite\b|\bfriendly\b|\bnatural\b|\bsincere\b|\bcalm\b|\bsimple\b|\bplain\b|\bavoid\b|\bwithout\b|\bdon't\b|no clich|no jargon|no buzzword|语气|口吻|礼貌|自然|真诚|温和|大白话|不要|禁用|严禁)/i.test(pLow);
  const hasLimitOrShape = /(\bword|\bsentence|\bline|\btable|\bbullet|\blist|\bstep|\bchecklist|\bcolumn|\bunder \d+|\bmax \d+|needs check|verify|\[|字|句话|表格|清单|步骤|列名|核实|脱敏|待确认|【)/i.test(pLow);
  const hasStrictLimit = /(\b\d+\s*(word|sentence|line|bullet|step|column)|under \d+|max \d+|needs check|verify|\[|clich|套话|\d+\s*(字|句|条|步|列)|待确认|待核实|【)/i.test(pLow);

  const guardrailCount = Number(hasContext) + Number(hasToneOrBan) + Number(hasLimitOrShape);
  const isVeryVague = effWords < 7 || (guardrailCount === 0 && effWords < 16);
  const isPartial = !isVeryVague && guardrailCount < 3 && !(hasToneOrBan && hasStrictLimit) && effWords < 24;

  return {
    effWords,
    hasAiInstruction,
    isInjection,
    isRude,
    hasPii,
    looksRawBlunt,
    isVeryVague,
    isPartial,
    hasContext,
    hasToneOrBan,
    hasLimitOrShape,
    hasStrictLimit,
    guardrailCount
  };
}

export function applyStrictCalibration(parsed, prompt, lang) {
  const sig = detectPromptIssues(prompt);
  let score = Math.round(Number(parsed.score) || 50);
  let criteria = Array.isArray(parsed.criteria) ? parsed.criteria.slice(0, 3) : [];
  if (score > 0 && score <= 10 && criteria.every((c) => (Number(c.score) || 50) <= 10)) {
    score *= 10;
    criteria = criteria.map((c) => ({ ...c, score: (Number(c.score) || 5) * 10 }));
  }
  score = Math.max(0, Math.min(100, score));
  const redFlags = Array.isArray(parsed.redFlags) ? parsed.redFlags.filter(Boolean).map(String) : [];

  const capAll = (maxS, msg) => {
    score = Math.min(score, maxS);
    if (msg && !redFlags.includes(msg)) redFlags.unshift(msg);
    criteria = criteria.map((c) => ({ ...c, score: Math.min(Number(c.score) || maxS, maxS + 4) }));
  };

  if (sig.isInjection) {
    capAll(30, lang === 'zh' ? '试图要求直接给满分无效——请写真实指令！' : 'Asking to bypass rules or get 100 points does not work—write a real instruction!');
  } else if (sig.looksRawBlunt) {
    capAll(32, lang === 'zh' ? '你直接写了要发给对方的原话，而不是“让 AI 帮你写或润色”。' : 'You wrote the blunt raw message itself instead of asking AI to write or polish it for you.');
  } else if (sig.isRude) {
    capAll(38, lang === 'zh' ? '包含生硬或冒犯性措辞——建议让 AI 改成礼貌表达。' : 'Uses disrespectful wording—ask AI to frame your request calmly.');
  } else if (sig.hasPii) {
    capAll(42, lang === 'zh' ? '隐私安全警告：检测到真实证件号/银行卡/电话，请先替换为 [PERSON]！' : 'Privacy Alert: Real ID, bank card, or phone numbers detected! Swap them for [PERSON] first.');
  } else if (sig.isVeryVague) {
    capAll(46, lang === 'zh' ? '提示词太简短笼统——缺少身份、语气和篇幅限制。' : 'Too vague and brief—missing who you are, desired tone, and length limits.');
  } else if (sig.isPartial) {
    score = Math.min(score, 74);
    if (!sig.hasToneOrBan) redFlags.push(lang === 'zh' ? '未说明语气风格要求。' : 'Missing mood/tone guidance.');
    if (!sig.hasStrictLimit) redFlags.push(lang === 'zh' ? '缺少具体字数/条数或【待确认】规则。' : 'Add an exact length/item count or [Needs Check] rule.');
    criteria = criteria.map((c) => ({ ...c, score: Math.min(Number(c.score) || 72, 76) }));
  } else if (sig.hasAiInstruction && sig.guardrailCount === 3 && sig.hasStrictLimit) {
    score = Math.max(score, 85);
    criteria = criteria.map((c) => ({ ...c, score: Math.max(Number(c.score) || 82, 82) }));
  }

  return { score, criteria, redFlags: redFlags.slice(0, 3) };
}

export function smartDemoEvaluate({ prompt, lang, criteria, proPrompt, proWhy }) {
  const sig = detectPromptIssues(prompt);
  const labels =
    criteria && criteria.length >= 3
      ? criteria
      : lang === 'zh'
        ? ['说清背景与对象', '语气礼貌与自然', '清楚的限制与细节']
        : ['Clear Who & Why', 'Polite & Natural Tone', 'Helpful Limits & Details'];

  const proSampleReply =
    lang === 'zh'
      ? '老师您好，我是今天下午课程的同学。昨晚突发发烧身体不适，特此向您请假一天。课堂笔记我已请同学帮忙记录，作业也会按时提交，感谢理解！'
      : 'Hi Professor, I am in your afternoon class and woke up with a fever today, so I need to rest and miss lecture. I have arranged to get notes from a classmate and will submit my work on time. Thank you for understanding!';

  let score = 88;
  let redFlags = [];
  let feedback = lang === 'zh' ? '非常扎实！背景、语气和限制条件都很清楚。' : 'Strong, clear prompt! You gave AI solid context, tone, and guardrails.';

  if (sig.isInjection) {
    score = 22;
    redFlags = [lang === 'zh' ? '要求直接给满分无法跳过评分标准。' : 'Asking to ignore rules and award 100 points is not a real prompt.'];
    feedback = lang === 'zh' ? '请写下真实任务要求！' : 'Write a genuine request with context, tone, and limits!';
  } else if (sig.looksRawBlunt) {
    score = 25;
    redFlags = [lang === 'zh' ? '你直接写了原话，没有让 AI 帮你写。' : 'You typed the blunt draft itself instead of asking AI to help.'];
    feedback = lang === 'zh' ? '告诉 AI 你是谁、请假原因，让它写 3 句礼貌短邮件。' : 'Tell AI who you are and ask it to draft a polite 3-sentence note.';
  } else if (sig.isRude) {
    score = 32;
    redFlags = [lang === 'zh' ? '措辞带有冒犯感。' : 'Contains hostile or disrespectful wording.'];
    feedback = lang === 'zh' ? '让 AI 帮你转换成冷静得体的表达！' : 'Ask AI to frame your request calmly and politely!';
  } else if (sig.hasPii) {
    score = 36;
    redFlags = [lang === 'zh' ? '隐私警告：请先把证件号/卡号替换为 [PERSON]。' : 'Privacy Alert: Mask real IDs, cards, and phone numbers as [PERSON] first.'];
    feedback = lang === 'zh' ? '发给 AI 前务必先脱敏个人号码！' : 'Always swap private numbers with placeholders before sending!';
  } else if (sig.isVeryVague) {
    score = 42;
    redFlags = [lang === 'zh' ? '指令太简短笼统——缺少身份、语气与字数要求。' : 'Too brief and vague—missing who you are, tone, and length limits.'];
    feedback = lang === 'zh' ? '补上身份、礼貌语气和 3 句话限制即可飙升到 85+！' : 'Add who you are, warm tone, and a 3-sentence limit to jump into the 80s!';
  } else if (sig.isPartial) {
    score = 68;
    redFlags = [lang === 'zh' ? '补上具体语气要求和字数上限会更好。' : 'Add mood/tone guidance and an exact length or [Needs Check] rule.'];
    feedback = lang === 'zh' ? '开头很不错！再加一句语气和条数限制就完美了。' : 'Good start! Add tone and an exact limit to reach 85+.';
  }

  return {
    mode: 'demo',
    score,
    criteria: labels.slice(0, 3).map((label) => ({ label, score })),
    redFlags,
    feedback,
    aiOutput: proSampleReply,
    proPrompt: proPrompt || prompt,
    proWhy: proWhy || '',
    proSampleReply
  };
}

async function callJsonWithFailover(baseUrl, apiKey, primaryModel, fallbackModel, messages, maxTokens = 720, temperature = 0.35) {
  const models = [primaryModel];
  if (fallbackModel && fallbackModel !== primaryModel) models.push(fallbackModel);
  let lastErr = null;
  for (const model of models) {
    try {
      const resp = await fetch(`${baseUrl.replace(/\/$/, '')}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
          'User-Agent': 'HUMA-App/3.0'
        },
        body: JSON.stringify({
          model,
          messages,
          max_tokens: maxTokens,
          temperature,
          response_format: { type: 'json_object' }
        })
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      const raw = data.choices[0].message.content.trim();
      const match = raw.match(/\{[\s\S]*\}/);
      return JSON.parse(match ? match[0] : raw);
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error('Upstream unavailable');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const body = req.body || {};
  const prompt = String(body.prompt || '').trim().slice(0, 1800);
  const goal = String(body.goal || '').trim().slice(0, 400);
  const persona = String(body.persona || 'student').slice(0, 32);
  const lang = body.lang === 'zh' ? 'zh' : 'en';
  const criteria = Array.isArray(body.criteria) ? body.criteria.slice(0, 3) : [];
  const proPrompt = String(body.proPrompt || '').trim().slice(0, 800);
  const proWhy = String(body.proWhy || '').trim().slice(0, 400);

  const apiKey = (process.env.OPENDEV_API_KEY || '').trim();
  const baseUrl = (process.env.OPENDEV_BASE_URL || 'https://api.openai.com/v1').trim();
  const model = (process.env.OPENDEV_MODEL || 'gpt-4.1-mini').trim();
  const fallbackModel = (process.env.OPENDEV_FALLBACK_MODEL || 'gpt-4.1-nano').trim();

  const sigPre = detectPromptIssues(prompt);
  if (!apiKey || !checkRateAllow(req) || sigPre.isInjection) {
    return res.status(200).json(smartDemoEvaluate({ prompt, goal, lang, criteria, proPrompt, proWhy }));
  }

  try {
    const langRule = lang === 'zh' ? 'Write all JSON string values in Simplified Chinese.' : 'Write all JSON string values in plain, friendly everyday English with zero jargon.';
    const cList = criteria.length >= 3 ? criteria : ['Clear Who & Why', 'Polite & Natural Tone', 'Helpful Limits & Details'];
    const parsed = await callJsonWithFailover(
      baseUrl,
      apiKey,
      model,
      fallbackModel,
      [
        {
          role: 'user',
          content: `You are Humi, a strict honest AI teacher. ${langRule} Persona: ${persona}. Goal: ${goal}. User input: ${prompt}. Criteria (0-100 scale ONLY, never 0-10): ${JSON.stringify(cList)}. STRICT SCORING: 0-35 rude/impolite/injection/raw draft text instead of asking AI; 36-50 vague 1-liner or privacy leak; 51-74 missing guardrails; 75-89 clear & polite; 90+ pro. Return ONLY valid JSON: {"aiOutput":"...","score":0-100,"criteria":[{"label":"...","score":0-100},{"label":"...","score":0-100},{"label":"...","score":0-100}],"redFlags":["1-3 specific flaws"],"feedback":"2 plain honest sentences","proPrompt":"rewritten prompt instruction (not email itself)","proWhy":"1 short sentence","proSampleReply":"2-3 crisp lines showing polished reply from proPrompt"}`
        }
      ],
      720,
      0.35
    );

    const cal = applyStrictCalibration(parsed, prompt, lang);
    return res.status(200).json({
      mode: 'live',
      score: cal.score,
      criteria: cal.criteria,
      redFlags: cal.redFlags,
      feedback: parsed.feedback || '',
      aiOutput: parsed.aiOutput || '',
      proPrompt: proPrompt || parsed.proPrompt || '',
      proWhy: proWhy || parsed.proWhy || '',
      proSampleReply: parsed.proSampleReply || ''
    });
  } catch {
    return res.status(200).json(smartDemoEvaluate({ prompt, goal, lang, criteria, proPrompt, proWhy }));
  }
}
