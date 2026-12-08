const GLOSSARY_CACHE = new Map();
const MAX_CACHE = 128;

function fallbackGlossary(mode, question, term, persona, customGoal, lang) {
  if (mode === 'deep_dive') {
    return {
      mode: 'demo',
      example:
        lang === 'zh'
          ? `结合你的日常（${customGoal || persona}），用上“${term}”时多加一句具体背景和要求，AI 答案立刻更准。`
          : `For your daily life (${customGoal || persona}), adding one concrete detail about "${term}" makes AI replies much clearer.`,
      tip: lang === 'zh' ? '试试在“练习场”用上这个技巧！' : 'Try testing this idea in the Practice tab!'
    };
  }
  return {
    mode: 'demo',
    isAiRelated: true,
    notice: '',
    title: question || term,
    simple: lang === 'zh' ? '这是一个面向日常生活的通俗解释。' : 'Here is a plain-language explanation tailored for everyday life.',
    analogy: lang === 'zh' ? '就像请朋友帮忙前，把要求和限制讲清楚。' : 'Think of it like giving clear steps to a helpful friend.',
    example: lang === 'zh' ? '可以这样问：“用三句大白话加一个小故事解释给我听。”' : 'Try asking: "Explain this in 3 simple lines with an everyday analogy."'
  };
}

async function callJsonWithFailover(baseUrl, apiKey, primaryModel, fallbackModel, prompt, maxTokens) {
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
          messages: [{ role: 'user', content: prompt }],
          max_tokens: maxTokens,
          temperature: 0.45,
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
  const mode = body.mode || 'ask';
  const question = String(body.question || '').trim().slice(0, 300);
  const term = String(body.term || '').trim().slice(0, 120);
  const persona = String(body.persona || 'student').slice(0, 32);
  const customGoal = String(body.customGoal || '').trim().slice(0, 160);
  const lang = body.lang === 'zh' ? 'zh' : 'en';

  const cacheKey = `${mode}|${lang}|${persona}|${customGoal.toLowerCase()}|${(question || term).toLowerCase()}`;
  if (GLOSSARY_CACHE.has(cacheKey)) {
    return res.status(200).json(GLOSSARY_CACHE.get(cacheKey));
  }

  const apiKey = (process.env.OPENDEV_API_KEY || '').trim();
  const baseUrl = (process.env.OPENDEV_BASE_URL || 'https://api.openai.com/v1').trim();
  const model = (process.env.OPENDEV_MODEL || 'gpt-4.1-mini').trim();
  const fallbackModel = (process.env.OPENDEV_FALLBACK_MODEL || 'gpt-4.1-nano').trim();

  if (!apiKey) {
    return res.status(200).json(fallbackGlossary(mode, question, term, persona, customGoal, lang));
  }

  const langRule = lang === 'zh' ? 'Respond in Simplified Chinese.' : 'Respond in plain, friendly English with zero jargon.';
  const prompt =
    mode === 'deep_dive'
      ? `You are Humi. ${langRule} Term: ${term}. Persona: ${persona}. Personal goal: ${customGoal || 'everyday life'}. Return ONLY JSON: {"example":"2 short sentences showing a real-life example for this user","tip":"1 short tip"}`
      : `You are Humi in an AI learning glossary. ${langRule} Question: "${question}". If NOT AI/tech/prompt related, set isAiRelated:false and notice:"This is not an AI-related topic, it's a general question—but here is a simple explanation anyway!" (or natural Chinese equivalent). Return ONLY JSON: {"isAiRelated":true,"notice":"...","title":"...","simple":"...","analogy":"...","example":"..."}`;

  try {
    const parsed = await callJsonWithFailover(baseUrl, apiKey, model, fallbackModel, prompt, mode === 'deep_dive' ? 300 : 450);
    const out = { mode: 'live', ...parsed };
    if (GLOSSARY_CACHE.size >= MAX_CACHE) {
      const oldest = GLOSSARY_CACHE.keys().next().value;
      GLOSSARY_CACHE.delete(oldest);
    }
    GLOSSARY_CACHE.set(cacheKey, out);
    return res.status(200).json(out);
  } catch {
    return res.status(200).json(fallbackGlossary(mode, question, term, persona, customGoal, lang));
  }
}
