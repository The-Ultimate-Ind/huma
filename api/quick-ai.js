import { applyStrictCalibration, smartDemoEvaluate } from './coach.js';

async function callTurboJson(baseUrl, apiKey, turboModel, backupModel, messages, maxTokens = 260) {
  const models = [turboModel];
  if (backupModel && backupModel !== turboModel) models.push(backupModel);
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
          temperature: 0.4,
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
  const mode = String(body.mode || 'polish').slice(0, 24);
  const lang = body.lang === 'zh' ? 'zh' : 'en';
  const persona = String(body.persona || 'student').slice(0, 32);

  const apiKey = (process.env.OPENDEV_API_KEY || '').trim();
  const baseUrl = (process.env.OPENDEV_BASE_URL || 'https://api.openai.com/v1').trim();
  const primaryModel = (process.env.OPENDEV_MODEL || 'gpt-4.1-mini').trim();
  const turboModel = (process.env.OPENDEV_FALLBACK_MODEL || 'gpt-4.1-nano').trim();
  const langRule = lang === 'zh' ? 'Write ALL string values in Simplified Chinese.' : 'Write ALL string values in plain, warm everyday English.';

  if (mode === 'polish') {
    const draft = String(body.draft || '').trim().slice(0, 1000);
    const goal = String(body.goal || '').trim().slice(0, 300);
    if (!apiKey) {
      return res.status(200).json({
        mode: 'demo',
        upgradedPrompt:
          lang === 'zh'
            ? `我是${persona}，正在处理“${goal || draft || '日常沟通'}”。请用真诚自然的大白话帮我完成，控制在 3 句话以内，不要套话。`
            : `I am a ${persona} working on "${goal || draft || 'an everyday message'}". Write a warm, natural response in 3 short sentences—avoid stiff clichés.`,
        whatChanged: lang === 'zh' ? '补上了身份背景、自然语气和 3 句话限制！' : 'Added who you are, warm natural tone, and a 3-sentence limit!'
      });
    }
    try {
      const parsed = await callTurboJson(baseUrl, apiKey, turboModel, primaryModel, [
        {
          role: 'user',
          content: `You are Humi, a fast prompt coach. ${langRule} Persona: ${persona}. Goal: ${goal}. Rough input: ${draft || goal}. Rewrite into a clear, polite 88+ PROMPT instruction to send to AI (NOT the final email itself!). Replace any real IDs/phones with [PERSON]. Include context, warm tone, and length limit. Return ONLY JSON: {"upgradedPrompt":"...","whatChanged":"1 short cheerful line"}`
        }
      ]);
      return res.status(200).json({ mode: 'live', upgradedPrompt: parsed.upgradedPrompt || draft, whatChanged: parsed.whatChanged || '' });
    } catch {
      return res.status(200).json({ mode: 'demo', upgradedPrompt: draft, whatChanged: '' });
    }
  }

  if (mode === 'followup') {
    const origPrompt = String(body.originalPrompt || '').trim().slice(0, 800);
    const firstOut = String(body.firstAiOutput || '').trim().slice(0, 1000);
    const history = Array.isArray(body.history) ? body.history.slice(-6) : [];
    const userReply = String(body.userReply || '').trim().slice(0, 500);
    if (!apiKey) {
      return res.status(200).json({ mode: 'demo', reply: lang === 'zh' ? '已按你的新要求调整完毕！' : 'Updated cleanly based on your follow-up!' });
    }
    const msgs = [
      { role: 'system', content: `You are a concise everyday AI partner inside HUMA. ${langRule} Keep replies to 2-4 short sentences. Return ONLY JSON: {"reply":"..."}` },
      { role: 'user', content: origPrompt || 'Hello' },
      { role: 'assistant', content: JSON.stringify({ reply: firstOut }) },
      ...history.map((t) => ({
        role: t.role === 'assistant' ? 'assistant' : 'user',
        content: t.role === 'assistant' ? JSON.stringify({ reply: String(t.content || '').slice(0, 500) }) : String(t.content || '').slice(0, 500)
      })),
      { role: 'user', content: userReply }
    ];
    try {
      const parsed = await callTurboJson(baseUrl, apiKey, turboModel, primaryModel, msgs, 280);
      return res.status(200).json({ mode: 'live', reply: parsed.reply || '' });
    } catch {
      return res.status(200).json({ mode: 'demo', reply: lang === 'zh' ? '已按你的要求优化！' : 'Updated based on your note!' });
    }
  }

  const testPrompt = String(body.prompt || '').trim().slice(0, 500);
  if (!apiKey) {
    const d = smartDemoEvaluate({ prompt: testPrompt, lang, criteria: [], proPrompt: '', proWhy: '' });
    return res.status(200).json({ mode: 'demo', score: d.score, tip: d.feedback, upgradedPrompt: d.proPrompt });
  }
  try {
    const parsed = await callTurboJson(
      baseUrl,
      apiKey,
      turboModel,
      primaryModel,
      [
        {
          role: 'user',
          content: `You are Humi on HUMA's front page. ${langRule} Visitor input: ${testPrompt}. Grade strictly 0-100. Return ONLY JSON: {"score":0-100,"tip":"1 short friendly sentence","upgradedPrompt":"crisp 2-sentence upgraded prompt"}`
        }
      ],
      240
    );
    const cal = applyStrictCalibration(parsed, testPrompt, lang);
    return res.status(200).json({ mode: 'live', score: cal.score, tip: parsed.tip || '', upgradedPrompt: parsed.upgradedPrompt || '' });
  } catch {
    const d = smartDemoEvaluate({ prompt: testPrompt, lang, criteria: [], proPrompt: '', proWhy: '' });
    return res.status(200).json({ mode: 'demo', score: d.score, tip: d.feedback, upgradedPrompt: d.proPrompt });
  }
}
