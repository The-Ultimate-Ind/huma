function wrapLang(val) {
  if (val && typeof val === 'object' && ('en' in val || 'zh' in val)) {
    return { en: val.en ?? val.zh ?? '', zh: val.zh ?? val.en ?? '' };
  }
  return { en: val, zh: val };
}

function deriveUpgradeStep(teachObj, rn1) {
  if (rn1?.upgradeStep) return wrapLang(rn1.upgradeStep);
  const buildFor = (langCode) => {
    const tLang = teachObj[langCode] || teachObj.en || {};
    const ls = tLang.liveSwitches || {};
    const sw = ls.switches || [];
    const s1 = sw[0] || {
      label: langCode === 'zh' ? '+ 说明我的情况' : '+ Add My Context',
      promptAdd: langCode === 'zh' ? '我是初学者，想快速理清思路。' : 'I am a beginner looking for a practical plan.',
      replyResult: langCode === 'zh' ? '了解你的情况后，答案开始聚焦重点……' : 'With your context added, AI focuses on your situation...'
    };
    const s2 = sw[1] || {
      label: langCode === 'zh' ? '+ 限定清晰格式' : '+ Add Clear Format',
      promptAdd: langCode === 'zh' ? '请用 3 条简短大白话清单输出。' : 'Give me 3 short plain-English bullet points.',
      replyResult: langCode === 'zh' ? '1. 先定目标；2. 列出核心步骤；3. 检查细节。清晰好用！' : '1. Set clear goal; 2. Follow key steps; 3. Verify details—clean and ready!'
    };
    return {
      weakPrompt: ls.basePrompt || (langCode === 'zh' ? '帮我处理一下这件事。' : 'Help me with this.'),
      weakReply: ls.baseReply || (langCode === 'zh' ? '好的，关于这个问题有很多通用建议……' : 'Here is generic textbook advice that could apply to anyone...'),
      chips: [
        { id: 'c1', label: s1.label || '+ Add Context', addText: s1.promptAdd || '', replyBoost: s1.replyResult || '' },
        { id: 'c2', label: s2.label || '+ Add Format', addText: s2.promptAdd || '', replyBoost: s2.replyResult || '' }
      ]
    };
  };
  return { en: buildFor('en'), zh: buildFor('zh') };
}

function normalizeUnit(rawUnit, nextNum) {
  const uid = `u${nextNum}`;
  const colors = ['blue', 'teal', 'emerald', 'sky', 'amber'];
  const moods = ['wave', 'teach', 'happy', 'thinking', 'celebrate'];
  let teach = rawUnit.teachIntro || {};
  if (!('en' in teach) && !('zh' in teach)) {
    teach = { en: teach, zh: teach };
  }
  const rn1 = rawUnit.nodes?.n1 || {};
  const rn2 = rawUnit.nodes?.n2 || {};
  const rn3 = rawUnit.nodes?.n3 || {};
  const blocksWrapped = wrapLang(rn2.blocks || []);
  const validIds = (blocksWrapped.en || []).filter((b) => !b.distractor).map((b) => b.id);

  return {
    id: uid,
    number: nextNum,
    color: colors[(nextNum - 1) % colors.length],
    humiMood: moods[(nextNum - 1) % moods.length],
    isCustom: true,
    humiTip: wrapLang(rawUnit.humiTip || ''),
    title: wrapLang(rawUnit.title || `Personal Unit ${nextNum}`),
    subtitle: wrapLang(rawUnit.subtitle || ''),
    teachIntro: teach,
    nodes: {
      n1: {
        id: `${uid}-n1`,
        type: 'spot_flaw',
        xp: 15,
        title: wrapLang(rn1.title || 'Spot the Mistake'),
        question: wrapLang(rn1.question || ''),
        options: wrapLang(rn1.options || []),
        explanation: wrapLang(rn1.explanation || ''),
        upgradeStep: deriveUpgradeStep(teach, rn1)
      },
      n2: {
        id: `${uid}-n2`,
        type: 'prompt_blocks',
        xp: 20,
        title: wrapLang(rn2.title || 'Build Your Message'),
        instruction: wrapLang(rn2.instruction || ''),
        blocks: blocksWrapped,
        answerOrder: validIds.length ? validIds : ['b1', 'b2', 'b3', 'b4'],
        explanation: wrapLang(rn2.explanation || '')
      },
      n3: {
        id: `${uid}-n3`,
        type: 'boss_challenge',
        xp: 40,
        title: wrapLang(rn3.title || 'Real Practice'),
        brief: wrapLang(rn3.brief || ''),
        starters: wrapLang(rn3.starters || []),
        hint: wrapLang(rn3.hint || ''),
        criteria: wrapLang(rn3.criteria || ['Clear Who & Why', 'Polite Tone', 'Helpful Limits']),
        proPrompt: wrapLang(rn3.proPrompt || ''),
        proWhy: wrapLang(rn3.proWhy || '')
      }
    }
  };
}

function buildFallbackCustomUnit(nextNum, persona, customGoal, lang) {
  const topic = customGoal || (persona === 'worker' ? 'daily work tasks' : persona === 'curious' ? 'everyday life' : 'study projects');
  const raw =
    lang === 'zh'
      ? {
          humiTip: `把关于“${topic}”的具体要求一次说清，AI 立刻成为你的好帮手！`,
          title: `定制单元：${topic}`,
          subtitle: `围绕你的目标（${topic}）练习更清楚的表达`,
          teachIntro: {
            card1: {
              title: `如何让 AI 更好帮你处理“${topic}”`,
              explain: '告诉 AI 你的背景、希望的格式以及不确定的地方要标出来。',
              beforeLabel: '改进前 · 太笼统',
              beforeText: `“帮我弄一下${topic}。”`,
              afterLabel: '改进后 · 清晰好用',
              afterText: `“我是新手，正在处理${topic}，请用 3 条大白话步骤告诉我怎么做。”`
            },
            liveSwitches: {
              basePrompt: `帮我看看${topic}。`,
              baseReply: '关于这个话题有很多通用建议……',
              switches: [
                { id: 's1', label: '+ 说明我的情况', promptAdd: `我正在准备${topic}。`, replyResult: `明白！针对${topic}给你整理重点……` },
                { id: 's2', label: '+ 用清单排版', promptAdd: '请用 3 条简短步骤输出。', replyResult: '1. 明确目标；2. 准备材料；3. 检查细节。' },
                { id: 's3', label: '+ 禁止瞎编', promptAdd: '不确定处标【待确认】。', replyResult: '安全清单完成，不确定处已标【待确认】。' }
              ]
            },
            card2: {
              title: '专属任务 3 步口诀',
              explain: `处理${topic}时记住这三点：`,
              recipe: ['交代你的背景和目的。', '指定清单或表格格式。', '要求拿不准的地方标【待确认】。']
            }
          },
          nodes: {
            n1: {
              title: '找出含糊提问的小毛病',
              question: `如果只对 AI 说“帮我搞定${topic}”，为什么结果很难用？`,
              options: [
                { id: 'a', text: '缺少你的背景、希望的格式和字数限制。', correct: true },
                { id: 'b', text: 'AI 必须输入代码才能工作。', correct: false },
                { id: 'c', text: '提问必须超过 500 字。', correct: false }
              ],
              explanation: '交代背景和清晰格式，答案立刻变实用！'
            },
            n2: {
              title: '拼出一条清晰指令',
              instruction: `按最清楚的顺序拼出关于“${topic}”的指令：`,
              blocks: [
                { id: 'b1', text: `我目前正在处理${topic}，希望节省时间。` },
                { id: 'b2', text: '请用大白话帮我整理一份 3 步行动清单。' },
                { id: 'b3', text: '每条控制在 25 字以内。' },
                { id: 'b4', text: '拿不准的数据请标为【待确认】。' },
                { id: 'd1', text: '随便写越复杂越好。', distractor: true }
              ],
              explanation: '背景 + 格式 + 长度限制 + 防瞎编规则最稳！'
            },
            n3: {
              title: `实战：${topic}`,
              brief: `写一条清晰指令，请 AI 帮你围绕“${topic}”做一份简短计划清单，带字数限制。`,
              starters: [`我正在准备${topic}...`, '请用 3 条清晰步骤输出...', '不确定处标【待确认】...'],
              hint: '写明背景、3 步清单格式和字数限制。',
              criteria: ['说清背景与目的', '指定清单格式', '有字数或核实限制'],
              proPrompt: `我正在准备${topic}。请用大白话整理 3 步准备清单和 2 个避坑提醒，120 字以内，不确定处标【待确认】。`,
              proWhy: '背景、结构、字数与核实规则一次到位。'
            }
          }
        }
      : {
          humiTip: `Give clear details about ${topic}—AI turns into your custom helper right away!`,
          title: `Custom Focus: ${topic}`,
          subtitle: `Practice writing clear, practical prompts tailored to ${topic}`,
          teachIntro: {
            card1: {
              title: `Making AI genuinely helpful for ${topic}`,
              explain: 'Tell AI your situation, the exact shape you want, and what not to guess.',
              beforeLabel: 'Before · Too Vague',
              beforeText: `"Help me with ${topic}."`,
              afterLabel: 'After · Clear & Useful',
              afterText: `"I am working on ${topic}. Give me a simple 3-step checklist in plain words."`
            },
            liveSwitches: {
              basePrompt: `Help me with ${topic}.`,
              baseReply: 'There are many aspects to consider when getting started...',
              switches: [
                { id: 's1', label: '+ Add My Goal', promptAdd: `I am working on ${topic} as a beginner.`, replyResult: `Got it! Here is a beginner-friendly plan for ${topic}...` },
                { id: 's2', label: '+ Use a Simple List', promptAdd: 'Format as 3 short steps under 15 words each.', replyResult: '1. Define goal; 2. Gather key notes; 3. Double-check details.' },
                { id: 's3', label: '+ Stop Guessing', promptAdd: 'Mark unsure details [Needs Check].', replyResult: 'Checklist ready with uncertain items marked [Needs Check].' }
              ]
            },
            card2: {
              title: 'Your 3-Part Custom Recipe',
              explain: `Whenever you ask AI about ${topic}, combine these 3 pieces:`,
              recipe: ['Share who you are and your goal.', 'Pick an easy-to-scan shape (3 steps or table).', 'Add: Mark unsure facts [Needs Check].']
            }
          },
          nodes: {
            n1: {
              title: 'Spot the Vague Ask',
              question: `If you only type "Help me with ${topic}", why is the reply usually unhelpful?`,
              options: [
                { id: 'a', text: 'It misses your situation, desired shape, and simple length limits.', correct: true },
                { id: 'b', text: 'AI only understands computer code.', correct: false },
                { id: 'c', text: 'Every prompt must be 500 words long.', correct: false }
              ],
              explanation: 'Giving your goal, desired shape, and length limits makes replies immediately useful.'
            },
            n2: {
              title: 'Build a Custom Prompt',
              instruction: `Tap the blocks in the smartest order to get clear help with ${topic}:`,
              blocks: [
                { id: 'b1', text: `I am working on ${topic} and want a practical plan.` },
                { id: 'b2', text: 'Give me a simple 3-step checklist in plain everyday words.' },
                { id: 'b3', text: 'Keep each step under 20 words and skip jargon.' },
                { id: 'b4', text: 'Mark anything I should verify myself as [Needs Check].' },
                { id: 'd1', text: 'Write 10 dense paragraphs with zero headings.', distractor: true }
              ],
              explanation: 'Goal + checklist shape + plain words + safety check works every time!'
            },
            n3: {
              title: `Real Practice: ${topic}`,
              brief: `Write a clear instruction asking AI for a practical checklist on ${topic} with plain words and a length limit.`,
              starters: [`I am working on ${topic}...`, 'Format as 3 short steps in plain English...', 'Mark unsure details [Needs Check]...'],
              hint: 'Mention your goal, ask for a clear checklist, and cap the length.',
              criteria: ['Clear Goal & Context', 'Plain Language & Shape', 'Length or Check Rule'],
              proPrompt: `I am working on ${topic} and want to stay organized. Give me a plain-English 3-step checklist plus 2 common mistakes to avoid, under 100 words. Mark anything uncertain as [Needs Check].`,
              proWhy: 'Sets clear context, asks for a scannable checklist, caps length, and blocks guessing.'
            }
          }
        };
  return normalizeUnit(raw, nextNum);
}

async function callJsonWithFailover(baseUrl, apiKey, primaryModel, fallbackModel, prompt) {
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
          max_tokens: 1100,
          temperature: 0.5,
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
  const nextNum = Math.max(6, Math.min(30, Number(body.nextUnitNumber) || 6));
  const persona = String(body.persona || 'student').slice(0, 32);
  const level = String(body.level || 'beginner').slice(0, 32);
  const customGoal = String(body.customGoal || '').trim().slice(0, 160);
  const existingTitles = Array.isArray(body.existingTitles) ? body.existingTitles.slice(0, 15).map((x) => String(x).slice(0, 80)) : [];
  const lang = body.lang === 'zh' ? 'zh' : 'en';

  const apiKey = (process.env.OPENDEV_API_KEY || '').trim();
  const baseUrl = (process.env.OPENDEV_BASE_URL || 'https://api.openai.com/v1').trim();
  const model = (process.env.OPENDEV_MODEL || 'gpt-4.1-mini').trim();
  const fallbackModel = (process.env.OPENDEV_FALLBACK_MODEL || 'gpt-4.1-nano').trim();

  if (!apiKey) {
    return res.status(200).json({ mode: 'demo', unit: buildFallbackCustomUnit(nextNum, persona, customGoal, lang) });
  }

  const topicHint = customGoal || `${persona} everyday life (${level})`;
  const langRule = lang === 'zh' ? 'Write ALL text in Simplified Chinese.' : 'Write ALL text in plain everyday English.';
  const prompt = `Design Unit ${nextNum} of HUMA (Duolingo for everyday AI). ${langRule} User: persona=${persona}, level=${level}, goal=${topicHint}. Existing titles: ${JSON.stringify(existingTitles)}. Return ONLY compact valid JSON matching exact keys: {"humiTip":"...","title":"...","subtitle":"...","teachIntro":{"card1":{"title":"...","explain":"...","beforeLabel":"Before","beforeText":"...","afterLabel":"After","afterText":"..."},"liveSwitches":{"basePrompt":"...","baseReply":"...","switches":[{"id":"s1","label":"...","promptAdd":"...","replyResult":"..."},{"id":"s2","label":"...","promptAdd":"...","replyResult":"..."},{"id":"s3","label":"...","promptAdd":"...","replyResult":"..."}]},"card2":{"title":"...","explain":"...","recipe":["...","...","..."]}},"nodes":{"n1":{"title":"...","question":"...","options":[{"id":"a","text":"...","correct":true},{"id":"b","text":"...","correct":false},{"id":"c","text":"...","correct":false}],"explanation":"..."},"n2":{"title":"...","instruction":"...","blocks":[{"id":"b1","text":"..."},{"id":"b2","text":"..."},{"id":"b3","text":"..."},{"id":"b4","text":"..."},{"id":"d1","text":"...","distractor":true}],"explanation":"..."},"n3":{"title":"...","brief":"...","starters":["...","...","..."],"hint":"...","criteria":["...","...","..."],"proPrompt":"...","proWhy":"..."}}}`;

  try {
    const parsed = await callJsonWithFailover(baseUrl, apiKey, model, fallbackModel, prompt);
    return res.status(200).json({ mode: 'live', unit: normalizeUnit(parsed, nextNum) });
  } catch {
    return res.status(200).json({ mode: 'demo', unit: buildFallbackCustomUnit(nextNum, persona, customGoal, lang) });
  }
}
