// 125 everyday plain-language AI terms (EN + ZH)
// Categories: basics (50), techniques (25), safety (25), learning (25)

export const GLOSSARY_TERMS = [
  // =========================================================================
  // BASICS (50)
  // =========================================================================
  {
    id: 'prompt',
    category: 'basics',
    term: { en: 'Prompt', zh: '提问 / 提示词 (Prompt)' },
    simple: {
      en: 'The message or request you type to tell an AI what you want.',
      zh: '你发给 AI 的那句话或要求，用来告诉它你要什么。'
    },
    analogy: {
      en: 'Like ordering at a cafe: "iced latte, less sweet" gets you a better drink than just saying "coffee".',
      zh: '就像去奶茶店点单：“去冰少糖红茶拿铁”比只说“来杯喝的”准得多。'
    },
    example: {
      en: '"Write a polite 3-sentence reply saying I cannot make Friday’s meeting."',
      zh: '“帮我写三句礼貌的话，说明周五的会议我参加不了。”'
    }
  },
  {
    id: 'context',
    category: 'basics',
    term: { en: 'Context', zh: '背景情况 (Context)' },
    simple: {
      en: 'Helpful background facts you share so the AI understands your situation.',
      zh: '你告诉 AI 的前因后果，让它真正知道你现在是什么情况。'
    },
    analogy: {
      en: 'Like telling a friend "I only have 15 minutes and $10" before asking where to eat lunch.',
      zh: '就像问朋友午饭吃什么前，先说“我只有15分钟和20块钱”。'
    },
    example: {
      en: '"I am a college freshman writing to my club leader for the first time."',
      zh: '“我是一名大一新生，第一次给社团学长发消息。”'
    }
  },
  {
    id: 'system-role',
    category: 'basics',
    term: { en: 'Audience', zh: '给谁看 (Audience)' },
    simple: {
      en: 'Who will read or hear the AI’s message, so the words match them.',
      zh: '这段话最终是给谁看的，好让 AI 选最合适的用词。'
    },
    analogy: {
      en: 'You explain how a phone works very differently to your grandma than to a classmate.',
      zh: '你给奶奶讲怎么用微信，和给同学讲，说话方式完全不一样。'
    },
    example: {
      en: '"Explain this health tip in simple words for my retired parents."',
      zh: '“用通俗的话把这个健康常识讲给退休在家的爸妈听。”'
    }
  },
  {
    id: 'output',
    category: 'basics',
    term: { en: 'AI Reply (Output)', zh: 'AI 的回复 (Output)' },
    simple: {
      en: 'Whatever text, list, or answer the AI gives back after reading your message.',
      zh: 'AI 看完你的要求后，写出来给你的那段文字、清单或答案。'
    },
    analogy: {
      en: 'Your message is the order; the AI reply is the dish that arrives on your table.',
      zh: '你的提问是点单，AI 的回复就是端上桌的那道菜。'
    },
    example: {
      en: 'If the reply is too long, just say "Make this half as short."',
      zh: '如果回复太长，直接告诉它“帮我缩短一半”。'
    }
  },
  {
    id: 'ai-assistant',
    category: 'basics',
    term: { en: 'AI Assistant', zh: 'AI 小助手' },
    simple: {
      en: 'A helpful computer program you can chat with to write, plan, summarize, or learn.',
      zh: '一个能陪你聊天、帮写文字、理清思路或教你知识的电脑帮手。'
    },
    analogy: {
      en: 'Like a fast, patient helper sitting beside you who has read millions of books.',
      zh: '就像一个坐在你身边、读过海量书、随叫随到的耐心帮手。'
    },
    example: {
      en: 'Asking an AI assistant to organize your messy grocery list by store aisle.',
      zh: '让 AI 小助手把乱糟糟的购物清单按超市区域分好类。'
    }
  },
  {
    id: 'chat-window',
    category: 'basics',
    term: { en: 'Chat Thread', zh: '同一个对话窗口' },
    simple: {
      en: 'One ongoing conversation where the AI remembers what you said earlier in that window.',
      zh: '一轮连续的聊天窗口，AI 会记得你刚才在这里面说过的话。'
    },
    analogy: {
      en: 'Like a single phone call—everything said on this call stays in mind until you hang up.',
      zh: '就像打同一通电话，挂断之前，前面聊过的事对方都记得。'
    },
    example: {
      en: 'Staying in the same chat to say "Great, now make bullet #2 shorter."',
      zh: '在同一个对话里接着说：“不错，现在把第二条改短一点。”'
    }
  },
  {
    id: 'new-chat',
    category: 'basics',
    term: { en: 'Fresh Chat (New Topic)', zh: '新开对话' },
    simple: {
      en: 'Starting a brand-new conversation when you switch to a totally different topic.',
      zh: '换一个毫不相干的新话题时，重新点开一个空白聊天窗口。'
    },
    analogy: {
      en: 'Like wiping a whiteboard clean before sketching a new plan so old notes do not mix in.',
      zh: '就像画新计划前先把白板擦干净，避免旧笔记混进来。'
    },
    example: {
      en: 'After planning dinner, open a fresh chat before working on your resume.',
      zh: '规划完晚饭菜谱后，新开一个对话再改简历。'
    }
  },
  {
    id: 'chatbot',
    category: 'basics',
    term: { en: 'Chatbot', zh: '聊天机器人' },
    simple: {
      en: 'Any tool where you type or speak normally and get instant back-and-forth answers.',
      zh: '任何能像微信聊天一样一问一答的软件或网页。'
    },
    analogy: {
      en: 'Like texting with an automated helper instead of clicking twenty tiny menus.',
      zh: '就像通过发消息办事，不用再到处翻复杂的软件菜单。'
    },
    example: {
      en: 'Customer support chat boxes or everyday AI apps like ChatGPT and Gemini.',
      zh: '常见客服小窗口，或者日常用的 AI 对话软件。'
    }
  },
  {
    id: 'language-model',
    category: 'basics',
    term: { en: 'Language AI (LLM)', zh: '语言大模型' },
    simple: {
      en: 'An AI trained on huge amounts of writing so it knows how people explain things clearly.',
      zh: '读过海量文章学会“怎么好好说话”的 AI，最擅长文字理解和表达。'
    },
    analogy: {
      en: 'Like someone who read an entire library and learned the rhythm of everyday language.',
      zh: '就像读完一座图书馆、非常熟悉人类说话规律的写手。'
    },
    example: {
      en: 'Drafting a thank-you note or summarizing a long article.',
      zh: '帮你写一封感谢信，或者把长文章压缩成三句话。'
    }
  },
  {
    id: 'word-prediction',
    category: 'basics',
    term: { en: 'Next-Word Guessing', zh: '接龙式猜词' },
    simple: {
      en: 'How AI writes: it predicts the most helpful next word one piece at a time, rather than looking up a fixed database.',
      zh: 'AI 写字的原理：像接龙一样根据前文预测下一个最合理的词，而不是翻固定题库。'
    },
    analogy: {
      en: 'When someone says "Happy...", your brain naturally guesses "birthday!"—AI does that very fast.',
      zh: '别人说“祝你生日……”，你本能就会接“快乐”，AI 只是把这事做得飞快。'
    },
    example: {
      en: 'That is why clear clues in your message steer its next-word guesses cleanly.',
      zh: '所以你的提示词越清楚，它接龙出来的答案就越靠谱。'
    }
  },
  {
    id: 'tokens',
    category: 'basics',
    term: { en: 'Word Pieces (Tokens)', zh: '字词小块 (Token)' },
    simple: {
      en: 'Tiny chunks of words that AI reads and counts when handling long text.',
      zh: 'AI 内部计算文字长度时用的基本小单位，大概相当于半个词或一个汉字。'
    },
    analogy: {
      en: 'Like counting Lego bricks instead of finished toy houses to measure size.',
      zh: '就像不用“几栋房子”，而是按“用了多少块积木”来算大小。'
    },
    example: {
      en: 'Long documents use more word pieces, which is why very long chats eventually hit a limit.',
      zh: '文章越长占用的小块越多，太长时对话就会提示容量满。'
    }
  },
  {
    id: 'memory-limit',
    category: 'basics',
    term: { en: 'Chat Memory Limit', zh: '对话记忆上限' },
    simple: {
      en: 'How much text an AI can hold in mind inside one chat before older messages start fading.',
      zh: '在同一个对话里，AI 一次最多能记住多少文字；聊太长最早的内容会被挤掉。'
    },
    analogy: {
      en: 'Like a desk top—when it gets full of papers, the oldest page slips off the edge.',
      zh: '就像一张书桌，纸堆满之后，最早放上去的那几张会滑到桌边。'
    },
    example: {
      en: 'In a very long chat, remind the AI of your main goal or start a fresh chat.',
      zh: '聊了很久发现它忘事时，把核心要求再贴一遍或新开对话。'
    }
  },
  {
    id: 'model-choice',
    category: 'basics',
    term: { en: 'AI Version (Model)', zh: 'AI 版本 / 模型' },
    simple: {
      en: 'Different sizes of AI brains—some reply super fast, others think deeper on hard tasks.',
      zh: '不同大小的 AI 引擎：有的反应飞快适合日常，有的想得更深适合复杂难题。'
    },
    analogy: {
      en: 'Like picking a quick city bike for errands vs. a moving van for heavy furniture.',
      zh: '就像日常买菜骑小电驴更快，搬大件家具才需要货车。'
    },
    example: {
      en: 'Use a fast version for quick emails, and a deeper version for comparing tough contracts.',
      zh: '写短消息用快速版就行，分析复杂合同再用思考更深的版本。'
    }
  },
  {
    id: 'ai-draft',
    category: 'basics',
    term: { en: 'First Draft', zh: '第一版草稿' },
    simple: {
      en: 'Thinking of the AI’s first answer as a rough starting point for you to shape, not the final word.',
      zh: '把 AI 第一次给的答案看作“毛坯草稿”，由你来挑毛病和修改，而不是直接照搬。'
    },
    analogy: {
      en: 'Like pencil lines on a sketch before you ink the final drawing.',
      zh: '就像画画时先用铅笔打的底稿，还要自己擦改和描边。'
    },
    example: {
      en: 'Take the AI’s draft email and swap in two phrases that sound like how you actually talk.',
      zh: '拿 AI 写的草稿邮件，把里面两句话改成你平时爱用的口头禅。'
    }
  },
  {
    id: 'follow-up',
    category: 'basics',
    term: { en: 'Follow-Up Message', zh: '接着追问' },
    simple: {
      en: 'Sending a quick second reply to tweak what the AI just wrote instead of starting over.',
      zh: '不用推倒重来，直接接着它的回答说“再短一点”或“换个例子”。'
    },
    analogy: {
      en: 'Like tasting soup and adding a pinch of salt instead of throwing out the whole pot.',
      zh: '就像尝了一口汤觉得淡了，加一小勺盐就好，不用整锅倒掉重煮。'
    },
    example: {
      en: '"Good, now make it friendlier and cut it down to 3 bullet points."',
      zh: '“挺好，现在语气再温柔一点，只留三条要点。”'
    }
  },
  {
    id: 'regenerate',
    category: 'basics',
    term: { en: 'Try Again Button', zh: '换个答案 (重新生成)' },
    simple: {
      en: 'Asking the AI to take another fresh swing at the exact same message.',
      zh: '觉得这个回答不够满意，让 AI 按同一句话再重新写一版看看。'
    },
    analogy: {
      en: 'Like asking a photographer to snap one more photo with a different angle.',
      zh: '就像让拍照的朋友“再来一张”，多挑一个更好的角度。'
    },
    example: {
      en: 'Clicking Retry when a brainstorm list feels too predictable.',
      zh: '觉得给的点子太普通时，点一下重新生成换一组思路。'
    }
  },
  {
    id: 'vision-ai',
    category: 'basics',
    term: { en: 'Photo Reading (Vision)', zh: '看懂图片能力' },
    simple: {
      en: 'When an AI can look at a picture or screenshot you upload and answer questions about it.',
      zh: '把照片、截图或菜单拍给 AI，它能看懂图里的内容并回答你。'
    },
    analogy: {
      en: 'Like sending a photo of a foreign menu to a bilingual friend over text.',
      zh: '就像拍一张看不懂的菜单发给懂外语的朋友让他帮忙看。'
    },
    example: {
      en: 'Snapping a photo of your fridge ingredients and asking what dinner you can cook.',
      zh: '拍一下冰箱里的食材，问 AI 今晚能做什么菜。'
    }
  },
  {
    id: 'voice-mode',
    category: 'basics',
    term: { en: 'Voice Chat', zh: '语音对话' },
    simple: {
      en: 'Talking out loud to an AI with your microphone instead of typing on a keyboard.',
      zh: '不打字，直接对着手机麦克风和 AI 开口聊天。'
    },
    analogy: {
      en: 'Like leaving a quick voice note for a helpful friend while walking.',
      zh: '就像走路不方便打字时，直接发一条语音条沟通。'
    },
    example: {
      en: 'Practicing English speaking or asking for cooking steps hands-free.',
      zh: '双手做饭时语音问下一步放多少盐，或者练习口语。'
    }
  },
  {
    id: 'image-gen',
    category: 'basics',
    term: { en: 'Picture Making', zh: 'AI 画图' },
    simple: {
      en: 'Describing a scene with words so AI draws a brand-new image or poster idea.',
      zh: '用几句话描述画面，让 AI 帮你生成配图、头像或海报草图。'
    },
    analogy: {
      en: 'Like describing a birthday cake design to a baker in clear detail.',
      zh: '就像给蛋糕师形容你想要的生日蛋糕图案和颜色。'
    },
    example: {
      en: '"A clean flat illustration of a student reading under a tree in soft blue and green."',
      zh: '“一张蓝绿色系、简洁扁平风的学生在树下看书插画。”'
    }
  },
  {
    id: 'file-upload',
    category: 'basics',
    term: { en: 'Document Upload', zh: '上传文件' },
    simple: {
      en: 'Attaching a PDF, Word file, or spreadsheet so you do not have to copy-paste everything.',
      zh: '直接把 PDF、Word 文档或表格传给 AI，省去一段段复制粘贴。'
    },
    analogy: {
      en: 'Like handing someone a printed booklet instead of reading all 20 pages aloud.',
      zh: '就像直接把一整本小册子递给别人看，不用自己大声念 20 页。'
    },
    example: {
      en: 'Uploading a messy course syllabus and asking for a clean list of exam dates.',
      zh: '上传课程大纲 PDF，让 AI 把所有考试日期列成一张表。'
    }
  },
  {
    id: 'summarize',
    category: 'basics',
    term: { en: 'Summary', zh: '总结提炼' },
    simple: {
      en: 'Boiling a long article, email, or chapter down to its most important points.',
      zh: '把长文章、长邮件或书本章节压缩成最核心的几句话。'
    },
    analogy: {
      en: 'Like reading the movie trailer instead of watching all two hours first.',
      zh: '就像看两分钟电影预告片，先知道到底讲了什么重点。'
    },
    example: {
      en: '"Give me the 3 main takeaways from this article in simple words."',
      zh: '“用最简单的话告诉我这篇文章的 3 个核心要点。”'
    }
  },
  {
    id: 'rewrite',
    category: 'basics',
    term: { en: 'Rewrite / Polish', zh: '润色改写' },
    simple: {
      en: 'Keeping your own main idea while making the wording smoother, shorter, or kinder.',
      zh: '保留你原本的意思，请 AI 帮忙改得更通顺、更简短或更得体。'
    },
    analogy: {
      en: 'Like ironing a shirt you already picked out—same shirt, just neater.',
      zh: '就像把自己挑好的衬衫熨平整——还是你的衣服，只是更好看。'
    },
    example: {
      en: '"Keep my exact point here, just make it sound warmer and fix grammar."',
      zh: '“保留我的原意，帮我把语气改温和一点并顺一下语病。”'
    }
  },
  {
    id: 'translate',
    category: 'basics',
    term: { en: 'Natural Translation', zh: '自然翻译' },
    simple: {
      en: 'Translating between languages while matching cultural politeness and everyday phrasing.',
      zh: '不只是逐字硬翻，而是翻成对方母语里真正自然、得体的说法。'
    },
    analogy: {
      en: 'Like asking a bilingual local how people actually say a phrase at work.',
      zh: '就像问一位懂两国生活的本地朋友“这句话在国外平时怎么说更地道”。'
    },
    example: {
      en: '"Translate this into polite everyday English for a college advisor."',
      zh: '“把这段话翻成自然礼貌的英文，适合发给大学导师。”'
    }
  },
  {
    id: 'brainstorm',
    category: 'basics',
    term: { en: 'Brainstorming', zh: '头脑风暴 (找点子)' },
    simple: {
      en: 'Using AI to quickly list 10 fresh ideas so you never stare at a blank page.',
      zh: '卡壳不知道写什么或做什么时，让 AI 一口气抛出 10 个灵感帮你想。'
    },
    analogy: {
      en: 'Like throwing sticky notes onto a wall with a creative friend before picking your favorite 2.',
      zh: '就像和点子多的朋友往白板上贴便利贴，然后再挑出最顺眼的 2 个。'
    },
    example: {
      en: '"Give me 8 fun, low-cost weekend gift ideas for a friend who loves cooking."',
      zh: '“帮我想 8 个预算不高、送给喜欢做饭朋友的创意小礼物。”'
    }
  },
  {
    id: 'outline',
    category: 'basics',
    term: { en: 'Outline', zh: '列大纲' },
    simple: {
      en: 'Creating a simple skeleton of headings before writing a long essay, talk, or plan.',
      zh: '在写长文章、做 PPT 或定计划前，先搭好一二三四的骨架结构。'
    },
    analogy: {
      en: 'Like planning the rooms of a house on paper before buying bricks.',
      zh: '就像盖房子前先画好几个房间怎么分布，再动工砌墙。'
    },
    example: {
      en: '"Help me outline a 3-minute class presentation with 4 clear slides."',
      zh: '“帮我列一个 3 分钟课堂展示的 4 页 PPT 大纲。”'
    }
  },
  {
    id: 'checklist',
    category: 'basics',
    term: { en: 'Checklist', zh: '清单 (Checklist)' },
    simple: {
      en: 'Turning advice or instructions into clear step-by-step boxes you can tick off.',
      zh: '把一长串建议变成一条条可以照着打勾完成的小步骤。'
    },
    analogy: {
      en: 'Like a packing list before a trip so you never forget your charger.',
      zh: '就像出门旅游前的行李清单，一条条对照着收就不容易漏。'
    },
    example: {
      en: '"Turn this moving guide into a 7-step weekend checklist."',
      zh: '“把这份搬家攻略整理成一个 7 步周末打卡清单。”'
    }
  },
  {
    id: 'web-search-ai',
    category: 'basics',
    term: { en: 'Live Web Search AI', zh: '联网搜索 AI' },
    simple: {
      en: 'AI tools that look up today’s live websites before answering, instead of relying only on old training data.',
      zh: '先去实时查一下今天的网页新闻，再把整理好的答案告诉你的 AI。'
    },
    analogy: {
      en: 'Like a helper who checks today’s newspaper before answering about current prices.',
      zh: '就像回答今天菜价前，先低头看一眼今天最新报价单的人。'
    },
    example: {
      en: 'Checking today’s train schedules or brand-new software updates.',
      zh: '查询今天的列车时刻或刚刚发布的新规。'
    }
  },
  {
    id: 'training-cutoff',
    category: 'basics',
    term: { en: 'Knowledge Cutoff', zh: '知识截止日期' },
    simple: {
      en: 'The latest date of books and websites an offline AI learned from before it was finished.',
      zh: '未联网的 AI 模型在出厂前“最后一次读书”的时间点，之后的新事它不知道。'
    },
    analogy: {
      en: 'Like reading an encyclopedia printed last year—great for history, missing today’s weather.',
      zh: '就像翻去年印的百科全书：查历史很准，但查不到今天的新闻。'
    },
    example: {
      en: 'Always turn on web search or check official sites for recent prices and news.',
      zh: '查最新政策、票价或新闻时，一定要开联网或核对官网。'
    }
  },
  {
    id: 'hallucination-basic',
    category: 'basics',
    term: { en: 'AI Guessing (Made-Up Facts)', zh: 'AI 瞎编 (看似很真)' },
    simple: {
      en: 'When AI fills a gap with a smooth-sounding guess instead of admitting it does not know.',
      zh: '当 AI 不确定答案时，为了把话接下去而一本正经地编造假事实。'
    },
    analogy: {
      en: 'Like someone bluffing on a trivia game in a super confident voice.',
      zh: '就像猜谜游戏里明明不知道答案，却用特别笃定的语气蒙一个。'
    },
    example: {
      en: 'Inventing a fake quote or wrong store address—always double-check key facts.',
      zh: '编造不存在的名人名言或写错店铺地址——关键信息一定要核对。'
    }
  },
  {
    id: 'ai-agent',
    category: 'basics',
    term: { en: 'AI Agent (Helper That Acts)', zh: 'AI 智能体 (能动手办事)' },
    simple: {
      en: 'An AI that does not just chat—it can take several steps like searching, sorting, and filling forms.',
      zh: '不只是陪你聊天，还能自己分步骤查资料、整理文件或操作软件的 AI。'
    },
    analogy: {
      en: 'Difference between asking someone for directions vs. having them book the cab for you.',
      zh: '就像别人只给你指路，和直接帮你把车叫好之间的区别。'
    },
    example: {
      en: 'An agent that reads 10 receipts and neatly totals your travel expenses.',
      zh: '能自动看懂 10 张发票并帮你算好报销总额的助手。'
    }
  },
  {
    id: 'custom-instructions',
    category: 'basics',
    term: { en: 'Saved Preferences', zh: '个人偏好记忆' },
    simple: {
      en: 'A small profile note in an AI app telling it your style and job so you do not repeat it every chat.',
      zh: '在 AI 软件设置里提前写好“我是谁、喜欢怎么答”，以后每次不用重复说。'
    },
    analogy: {
      en: 'Like your regular coffee shop remembering "oat milk, no sugar" automatically.',
      zh: '就像常去的咖啡店自动记住你“永远少冰不加糖”。'
    },
    example: {
      en: 'Saving "Always answer in plain words with short bullet points."',
      zh: '设置好“默认用大白话和简短要点回答我”。'
    }
  },
  {
    id: 'prompt-template',
    category: 'basics',
    term: { en: 'Reusable Recipe (Template)', zh: '万能提问模板' },
    simple: {
      en: 'A fill-in-the-blank prompt you save and reuse whenever a common task pops up.',
      zh: '把好用的提问句式存成填空题，下次遇到同类事改几个词就能直接用。'
    },
    analogy: {
      en: 'Like keeping your favorite pancake recipe card stuck on the fridge.',
      zh: '就像把最拿手的家常菜食谱贴在冰箱门上，想做随时照着来。'
    },
    example: {
      en: '"I am [role]. Write a [length] reply to [person] with a [tone] mood."',
      zh: '“我是【身份】，帮我给【对象】写一段【字数】的话，语气要【风格】。”'
    }
  },
  {
    id: 'free-vs-paid',
    category: 'basics',
    term: { en: 'Free vs. Plus Plans', zh: '免费版与付费版区别' },
    simple: {
      en: 'Free AI plans handle everyday writing and learning great; paid plans mainly add higher limits and extra files.',
      zh: '绝大多数日常写字和学习用免费版就绰绰有余；付费版主要增加次数和长文件容量。'
    },
    analogy: {
      en: 'Like using a free city park vs. paying for a private gym locker—you can run great in both.',
      zh: '就像在免费公园跑步和去付费健身房，日常锻炼在免费公园完全够用。'
    },
    example: {
      en: 'Master clear prompting on free plans first—skill matters 10x more than price.',
      zh: '先把清楚提问的本事练好，比花钱买会员管用十倍。'
    }
  },
  {
    id: 'multimodal',
    category: 'basics',
    term: { en: 'All-in-One Input (Text + Image)', zh: '图文多模态' },
    simple: {
      en: 'An AI that understands typed words, photos, audio, and documents together in one chat.',
      zh: '在同一个窗口里，既能读文字，又能看图片、听语音、读文档的全能能力。'
    },
    analogy: {
      en: 'Like talking to a tutor where you can speak, point at a photo, and pass a handout.',
      zh: '就像面对面找老师，既能说话问，又能指着图问，还能递纸质讲义。'
    },
    example: {
      en: 'Uploading a screenshot of a confusing error and asking what button to click.',
      zh: '把看不懂的软件报错截图发给 AI，问它下一步点哪里。'
    }
  },
  {
    id: 'clarity',
    category: 'basics',
    term: { en: 'Clear Ask', zh: '把话说明白' },
    simple: {
      en: 'Stating exactly what you want done instead of leaving the AI to guess your goal.',
      zh: '直接讲清楚到底要 AI 干嘛，而不是丢给它一个含糊词让它瞎猜。'
    },
    analogy: {
      en: 'Saying "Fold the towels" instead of just pointing at the laundry room and saying "Help".',
      zh: '说“帮我把毛巾叠好”，而不是指着阳台只说一句“帮个忙”。'
    },
    example: {
      en: 'Instead of "Marketing help", ask "Give me 3 Instagram caption ideas for a bakery."',
      zh: '别只写“帮忙做营销”，要写“给面包店想 3 条朋友圈配文”。'
    }
  },
  {
    id: 'specificity',
    category: 'basics',
    term: { en: 'Specific Details', zh: '加点真实细节' },
    simple: {
      en: 'Adding real names, times, budgets, or reasons so the AI’s reply feels custom-made.',
      zh: '在提问里顺手带上时间、预算、原因等小细节，答案会立刻变得很贴身。'
    },
    analogy: {
      en: 'Asking for "shoes for a rainy 20-minute walk to work" vs. just "shoes".',
      zh: '说“适合下雨天走 20 分钟上班穿的防滑鞋”，比只搜“鞋子”准得多。'
    },
    example: {
      en: 'Mentioning "for 4 people, 1 vegetarian, ¥200 budget" when planning dinner.',
      zh: '订餐前写明“4个人吃，有1位素食，总预算200元”。'
    }
  },
  {
    id: 'ai-slop',
    category: 'basics',
    term: { en: 'Robotic AI Writing ("AI Clichés")', zh: '“AI 味”套话' },
    simple: {
      en: 'Overused stiff phrases like "delve into", "tapestry", or "in today’s fast-paced world" that scream robot.',
      zh: '像“综上所述”“在这个瞬息万变的时代”“深度赋能”这类一看就假大空的机器人腔调。'
    },
    analogy: {
      en: 'Like wearing a tuxedo to grab noodles—way too stiff for normal life.',
      zh: '就像去楼下吃碗面却穿了一身燕尾服——用力过猛、太不自然。'
    },
    example: {
      en: 'Tell AI: "Use plain everyday words and ban stiff buzzwords."',
      zh: '直接告诉 AI：“用平时聊天的简单词，不要出现空洞套话。”'
    }
  },
  {
    id: 'copy-edit',
    category: 'basics',
    term: { en: 'Human Touch Review', zh: '人工最后润色' },
    simple: {
      en: 'Doing a quick 20-second read of any AI text to add your own voice before hitting send.',
      zh: '发出去前花 20 秒自己读一遍，删掉别扭的词、加上一句你自己的风格。'
    },
    analogy: {
      en: 'Like tasting and plating a meal-kit dinner before serving it to guests.',
      zh: '就像半成品菜炒好后，自己再撒点葱花装盘上桌。'
    },
    example: {
      en: 'Changing "I trust this finds you well" back to "Hi Maya!"',
      zh: '把客套的“见信安”改回你平时爱叫的“哈喽小雅！”'
    }
  },
  {
    id: 'ai-search-vs-google',
    category: 'basics',
    term: { en: 'AI Chat vs. Search Engine', zh: 'AI 对话 vs 传统搜索' },
    simple: {
      en: 'Search engines find links to read; AI explains, compares, and writes custom answers for you.',
      zh: '搜索引擎负责给你找出一堆网页链接；AI 负责读完后按你的需求总结、对比和起草。'
    },
    analogy: {
      en: 'Search is a library catalog pointing to shelves; AI is a helper reading 3 books to answer your question.',
      zh: '搜索像图书馆目录告诉你书在哪；AI 像助手帮你翻完几本书后直接讲重点。'
    },
    example: {
      en: 'Use search for official websites; use AI to draft plans or explain tough ideas.',
      zh: '找官方入口用搜索，梳理思路和听懂难点用 AI。'
    }
  },
  {
    id: 'autocomplete',
    category: 'basics',
    term: { en: 'Smart Autocomplete', zh: '智能补全' },
    simple: {
      en: 'When an app suggests the rest of your sentence as you type an email or note.',
      zh: '打字写邮件或笔记时，输入框自动替你猜出后面半句话，按一下就能补上。'
    },
    analogy: {
      en: 'Like a friend finishing your sentence when they know what you mean.',
      zh: '就像懂你的朋友在你停顿时顺口把下半句接出来。'
    },
    example: {
      en: 'Email apps suggesting "Looking forward to hearing from you!"',
      zh: '写邮件时自动提示“期待您的回复！”'
    }
  },
  {
    id: 'temperature',
    category: 'basics',
    term: { en: 'Creativity Level', zh: '发挥自由度' },
    simple: {
      en: 'A hidden dial in AI tools: low means steady and factual, high means playful and surprising.',
      zh: '决定 AI 回答偏稳重还是偏天马行空的开关：低则严谨，高则更有创意。'
    },
    analogy: {
      en: 'Like following a baking recipe strictly vs. improvising a smoothie flavor.',
      zh: '就像照着菜谱精准称克重做烘焙，和随心搭配一杯特调果汁的区别。'
    },
    example: {
      en: 'Ask for "playful, unusual ideas" when brainstorming, and "stick strictly to my notes" for facts.',
      zh: '找灵感时让它“大胆一点”，整理账单时要求“严格照原文来”。'
    }
  },
  {
    id: 'hallucination-spot',
    category: 'basics',
    term: { en: 'Confidence vs. Truth', zh: '语气自信 ≠ 绝对正确' },
    simple: {
      en: 'AI always writes in a calm, confident tone—even when it is completely wrong.',
      zh: 'AI 永远用很镇定、很有把握的语气说话——哪怕它正在胡说八道。'
    },
    analogy: {
      en: 'Like a GPS speaking in a calm voice even when a bridge is closed for repairs.',
      zh: '就像导航永远用温柔镇定的声音指路，哪怕前面那座桥正在修路封了。'
    },
    example: {
      en: 'Never let a polished tone fool you into skipping a quick fact check.',
      zh: '别被写得特别顺滑的文章迷惑，关键数据照样要核对。'
    }
  },
  {
    id: 'prompt-history',
    category: 'basics',
    term: { en: 'Chat History', zh: '历史聊天记录' },
    simple: {
      en: 'Your saved list of past AI chats so you can revisit an itinerary, recipe, or study guide anytime.',
      zh: '侧边栏里保存的过去对话列表，以后随时能翻出以前整理好的攻略或笔记。'
    },
    analogy: {
      en: 'Like keeping labeled notebooks on your shelf by topic.',
      zh: '就像书架上贴好标签的笔记本，随时抽出来看。'
    },
    example: {
      en: 'Renaming a chat "Suzhou Trip Plan" so you find it fast next week.',
      zh: '把聊天重命名为“苏州周末计划”，下周一眼就能找到。'
    }
  },
  {
    id: 'plain-language',
    category: 'basics',
    term: { en: 'Plain-Language Mode', zh: '大白话模式' },
    simple: {
      en: 'Asking the AI directly to drop technical words and speak like a normal person.',
      zh: '直接要求 AI 收起专业术语，用小学生或普通朋友能听懂的话来讲。'
    },
    analogy: {
      en: 'Like asking a doctor "What does this mean for my daily food?" instead of reading Latin terms.',
      zh: '就像问医生“直白点说我平时吃饭要注意啥？”，而不是听一串拉丁学名。'
    },
    example: {
      en: '"Explain this insurance clause in 3 plain sentences with zero legal words."',
      zh: '“用 3 句大白话讲清楚这条保险条款到底保什么，不要法律术语。”'
    }
  },
  {
    id: 'good-enough',
    category: 'basics',
    term: { en: '80% Head Start', zh: '80 分起步法' },
    simple: {
      en: 'Using AI to get 80% of a boring chore done in 30 seconds so you only polish the final 20%.',
      zh: '让 AI 用 30 秒帮你搞定最费劲的 80% 粗活，你只把精力花在最关键的 20% 润色上。'
    },
    analogy: {
      en: 'Like buying pre-chopped veggies so you enjoy cooking the final stir-fry.',
      zh: '就像把难洗难切的备菜先弄好，你只需要开火炒出好味道。'
    },
    example: {
      en: 'Letting AI draft the meeting recap structure, then fixing two nuance lines yourself.',
      zh: '让 AI 先搭好会议纪要框架，你只核对并补两句核心结论。'
    }
  },
  {
    id: 'ai-etiquette',
    category: 'basics',
    term: { en: 'Being Direct vs. Polite', zh: '直接说清楚（不必太客套）' },
    simple: {
      en: 'You can be friendly, but AI does not have feelings—clear, direct words work better than long apologies.',
      zh: 'AI 没有玻璃心，不用写一大段客套铺垫，礼貌而直接地把要求说出来效率最高。'
    },
    analogy: {
      en: 'Like setting a kitchen timer—saying "10 minutes" is clearer than "Sorry to bother you..."',
      zh: '就像定厨房闹钟，直接按“10 分钟”比说半天客气话管用。'
    },
    example: {
      en: '"Shorten paragraph 2 to 20 words" beats "If it is not too much trouble..."',
      zh: '“把第二段缩到 20 字”比“不好意思麻烦你能否再改短一点”更清晰。'
    }
  },
  {
    id: 'split-tasks',
    category: 'basics',
    term: { en: 'Step-by-Step Tasks', zh: '大任务拆小做' },
    simple: {
      en: 'Breaking one giant request ("plan my whole business") into 3 small chats (idea -> budget -> intro).',
      zh: '不要一口气让 AI 写一整本书，拆成“列大纲 -> 写第一部分 -> 检查”几小步效果好十倍。'
    },
    analogy: {
      en: 'Like eating a sandwich in bites instead of trying to swallow it whole.',
      zh: '就像吃三明治要一口一口咬，没法整块直接吞。'
    },
    example: {
      en: 'First ask for an outline; once you like it, ask it to draft Section 1.',
      zh: '先让它列大纲，确认满意后再让它写第一部分。'
    }
  },
  {
    id: 'save-prompt',
    category: 'basics',
    term: { en: 'Personal Prompt Box', zh: '个人常用句库' },
    simple: {
      en: 'Keeping a simple notes page of your 5 favorite AI requests that always work well for you.',
      zh: '在手机备忘录存下你试过最顺手的 5 句提问法，需要时复制过来改改就能用。'
    },
    analogy: {
      en: 'Like bookmarking the 5 websites you actually open every week.',
      zh: '就像浏览器里只收藏每周真会点开的那 5 个网站。'
    },
    example: {
      en: 'Saving your favorite weekly summary prompt in your phone Notes app.',
      zh: '把每周写周报用的提示词存在手机备忘录置顶。'
    }
  },
  {
    id: 'human-judgment',
    category: 'basics',
    term: { en: 'You Are the Driver', zh: '你是最终拍板人' },
    simple: {
      en: 'AI suggests options fast, but you know the people, feelings, and stakes—so you always decide.',
      zh: 'AI 负责快速出主意，但你才了解真实的人情世故与后果，永远由你来拍板。'
    },
    analogy: {
      en: 'Like cruise control or map suggestions in a car—your hands stay on the steering wheel.',
      zh: '就像开车时的地图导航——路线它来算，方向盘永远在你手里。'
    },
    example: {
      en: 'Reading AI’s apology message and checking if it actually sounds sincere to your friend.',
      zh: '读一遍 AI 写的道歉消息，判断好友收到后会不会真的觉得诚恳。'
    }
  },
  {
    id: 'daily-habit',
    category: 'basics',
    term: { en: '5-Minute AI Habit', zh: '每天 5 分钟小习惯' },
    simple: {
      en: 'Using AI on one tiny daily friction (a tricky reply, a recipe, a note) until it feels effortless.',
      zh: '每天挑一件小麻烦事（一句难回的微信、一份杂乱笔记）顺手用一次 AI，越用越顺。'
    },
    analogy: {
      en: 'Like learning to ride a bike for 5 minutes a day instead of reading a manual once.',
      zh: '就像每天骑五分钟自行车，比背一整本骑行手册学会得快。'
    },
    example: {
      en: 'Using HUMA’s 1-minute Practice tab before sending your next tricky email.',
      zh: '下次发重要邮件前，先在 HUMA 练习场花一分钟试写一遍。'
    }
  },

  // =========================================================================
  // ASKING BETTER / TECHNIQUES (25)
  // =========================================================================
  {
    id: 'role',
    category: 'techniques',
    term: { en: 'Give It a Role', zh: '设定身份视角 (Role)' },
    simple: {
      en: 'Asking the AI to answer from a helpful point of view—like a calm coach, strict editor, or tour guide.',
      zh: '让 AI 站到某个具体身份上去帮你看问题——比如耐心私教、严格编辑或本地导游。'
    },
    analogy: {
      en: 'Like choosing whether to ask your coach, your doctor, or your best friend for advice.',
      zh: '就像遇到事情时，决定找教练、找医生还是找闺蜜给你出主意。'
    },
    example: {
      en: '"Act as a supportive career mentor reviewing my resume for an internship."',
      zh: '“请扮演一位热心的职业导师，帮我看看这份实习简历。”'
    }
  },
  {
    id: 'tone',
    category: 'techniques',
    term: { en: 'Pick the Mood (Tone)', zh: '指定说话语气 (Tone)' },
    simple: {
      en: 'Telling AI the emotional feel you want—warm, direct, playful, calm, or formal.',
      zh: '告诉 AI 这段话应该是什么气氛——温暖、干脆、轻松幽默，还是正式礼貌。'
    },
    analogy: {
      en: 'How you text a close roommate is totally different from how you write to a professor.',
      zh: '你给室友发微信的口气，和给老师发邮件的口气完全不一样。'
    },
    example: {
      en: '"Keep the tone warm and casual—avoid stiff office words."',
      zh: '“语气自然随和，像平时朋友聊天一样，不要用公文套话。”'
    }
  },
  {
    id: 'constraints',
    category: 'techniques',
    term: { en: 'Set Simple Limits', zh: '定下小边界 (Limits)' },
    simple: {
      en: 'Clear rules on length, budget, or words to avoid so the AI stays focused.',
      zh: '提前说清楚字数上限、预算范围或“不准写什么”，防止 AI 扯太远。'
    },
    analogy: {
      en: 'Like saying "Pack for 3 days, carry-on bag only, no heavy coats."',
      zh: '就像收拾行李时定规矩：“只带3天衣服，一个小书包，不带厚棉袄。”'
    },
    example: {
      en: '"Under 70 words, no exclamation marks, and zero jargon."',
      zh: '“不超过 70 字，不用感叹号，不要出现专业术语。”'
    }
  },
  {
    id: 'format',
    category: 'techniques',
    term: { en: 'Choose the Shape (Format)', zh: '指定排版形状 (Format)' },
    simple: {
      en: 'Telling AI whether you want a table, 3 bullet points, a checklist, or one short paragraph.',
      zh: '告诉 AI 答案要长什么样——做成表格、3 条要点、打卡清单，还是三句话。'
    },
    analogy: {
      en: 'Like asking for groceries sorted by aisle instead of one giant messy paragraph.',
      zh: '就像让清单按“蔬菜/日用品”分好类，而不是挤成一团。'
    },
    example: {
      en: '"Put the pros and cons in a simple 2-column table."',
      zh: '“请用左右两列表格对比优点和缺点。”'
    }
  },
  {
    id: 'iteration',
    category: 'techniques',
    term: { en: 'Tweak Step by Step', zh: '一步步微调 (Iterate)' },
    simple: {
      en: 'Never settling for the first reply—ask for quick tweaks until it sounds just right.',
      zh: '不指望第一下就完美，拿到初稿后顺手指挥 AI 改短、换词或调语气。'
    },
    analogy: {
      en: 'Like getting a haircut: you say "a little shorter on the sides" until it fits.',
      zh: '就像理发时照着镜子说“刘海再修碎一点”，慢慢调到最好看。'
    },
    example: {
      en: '"Great start! Now make point #2 shorter and change the greeting."',
      zh: '“大体不错！现在把第二条精简一半，开头称呼改轻松点。”'
    }
  },
  {
    id: 'few-shot',
    category: 'techniques',
    term: { en: 'Show an Example', zh: '给它看个样本 (Examples)' },
    simple: {
      en: 'Pasting 1 or 2 real messages you wrote before so the AI matches your personal style.',
      zh: '直接贴一两段你以前写过的真实句子给 AI 看，让它照着你的风格写。'
    },
    analogy: {
      en: 'Showing a hairdresser a photo is 10x clearer than describing bangs in words.',
      zh: '给理发师直接看一张照片，比口头形容十遍“怎么剪”清楚十倍。'
    },
    example: {
      en: '"Here are two updates I wrote last week. Match this short, upbeat style."',
      zh: '“这是我上周发的两条群通知，请模仿这种简短利落的节奏写今天的。”'
    }
  },
  {
    id: 'banned-words',
    category: 'techniques',
    term: { en: 'Do-Not-Use List', zh: '禁用词黑名单' },
    simple: {
      en: 'Listing 2 or 3 cheesy words you forbid the AI from using so writing stays natural.',
      zh: '点名禁用一两个让人起鸡皮疙瘩的词，逼着 AI 写出更真诚的句子。'
    },
    analogy: {
      en: 'Like telling a cook "No cilantro and no chili" before they start.',
      zh: '就像点菜前直接跟厨师说：“不要香菜，不放辣。”'
    },
    example: {
      en: '"Avoid clichés like synergy, delve, or hope this email finds you well."',
      zh: '“禁用‘赋能’‘抓手’‘浅谈’这类假大空词汇。”'
    }
  },
  {
    id: 'devils-advocate',
    category: 'techniques',
    term: { en: 'Ask for the Downside', zh: '主动让它挑刺' },
    simple: {
      en: 'Asking AI to argue against your idea so you uncover hidden risks before acting.',
      zh: '别让 AI 一味夸你，专门让它站在反方角度找漏洞、泼冷水。'
    },
    analogy: {
      en: 'Like asking a blunt friend "Be honest—why might this plan go wrong?"',
      zh: '就像问一个靠谱损友：“说实话，这事最容易在哪个地方翻车？”'
    },
    example: {
      en: '"Give me the 3 strongest reasons NOT to buy this espresso machine."',
      zh: '“给我 3 个我买了这台咖啡机半年后可能会后悔的理由。”'
    }
  },
  {
    id: 'compare-options',
    category: 'techniques',
    term: { en: '3-Choice Comparison', zh: '要 3 个不同档次方案' },
    simple: {
      en: 'Asking for Safe, Balanced, and Bold options so you can pick what fits best.',
      zh: '让 AI 一次给出“稳妥型 / 均衡型 / 大胆型”三种选择，挑起来最省心。'
    },
    analogy: {
      en: 'Like seeing Small, Medium, and Large cups side by side on the counter.',
      zh: '就像店员把小杯、中杯、大杯排在一起让你一眼挑出最合适的。'
    },
    example: {
      en: '"Give me 3 reply options: very polite, casual-friendly, and ultra-short."',
      zh: '“给我 3 个回复版本：极度礼貌版、朋友自然版、十个字极简版。”'
    }
  },
  {
    id: 'missing-info-rule',
    category: 'techniques',
    term: { en: 'Ask-Me-First Trick', zh: '先反问我再写' },
    simple: {
      en: 'Telling AI "Ask me 3 quick questions first if anything is unclear" before it writes.',
      zh: '在提问末尾加一句“如果缺信息，先反问我 3 个问题再动手写”，效果准得惊人。'
    },
    analogy: {
      en: 'Like a tailor measuring your shoulders before cutting the cloth.',
      zh: '就像裁缝动剪刀前先拿软尺量一下你的肩宽和袖长。'
    },
    example: {
      en: '"Before planning my trip, ask me 3 questions about budget and pace."',
      zh: '“帮我排行程前，先问我 3 个关于预算和节奏的问题。”'
    }
  },
  {
    id: 'mark-unknowns',
    category: 'techniques',
    term: { en: 'Mark Unsure Info', zh: '缺信息标“待确认”' },
    simple: {
      en: 'Instructing AI to write "[Needs Check]" instead of inventing missing dates or owners.',
      zh: '明确要求 AI“遇到原文没写的日期或人名，直接标‘待确认’，不许瞎猜”。'
    },
    analogy: {
      en: 'Like putting a yellow sticky note on a blank box instead of scribbling a fake number.',
      zh: '就像表格空着时贴个便利贴写“待补”，而不是随便填个假数字凑数。'
    },
    example: {
      en: '"If a meeting task has no owner listed, mark it [Needs Confirmation]."',
      zh: '“如果纪要里没写谁负责，统一标注为【待确认】。”'
    }
  },
  {
    id: 'one-sentence-rule',
    category: 'techniques',
    term: { en: 'Word & Sentence Cap', zh: '卡死字数与句数' },
    simple: {
      en: 'Adding an exact cap like "3 sentences max" or "under 60 words" to stop rambling.',
      zh: '直接规定“最多 3 句话”或“60 字以内”，专治 AI 啰嗦爱写小作文的毛病。'
    },
    analogy: {
      en: 'Like writing on a small postcard—there is only room for what truly matters.',
      zh: '就像在小小的明信片上写字，空间有限，逼着自己只写最关键的那几句。'
    },
    example: {
      en: '"Explain this rule in 2 sentences under 35 words."',
      zh: '“用两句话讲完这条规定，总字数不超过 35 个字。”'
    }
  },
  {
    id: 'extract-only',
    category: 'techniques',
    term: { en: 'Stick Strictly to My Text', zh: '只从我给的材料里提炼' },
    simple: {
      en: 'Telling AI "Use ONLY the facts pasted below" so it never mixes in outside guesses.',
      zh: '告诉 AI“只能根据下面这段文字回答，不要自己加戏”，彻底防止它乱发挥。'
    },
    analogy: {
      en: 'Like telling an assistant "Sort only the papers on this desk, do not bring new ones."',
      zh: '就像交代助手“只整理桌上的这几份文件，别从外面拿新材料进来”。'
    },
    example: {
      en: '"List deadlines using ONLY the syllabus pasted below."',
      zh: '“严格只根据下方大纲列出截止日期。”'
    }
  },
  {
    id: 'critique-first',
    category: 'techniques',
    term: { en: 'Review Without Rewriting', zh: '只给建议不代写' },
    simple: {
      en: 'Asking AI to point out 3 improvements on your writing while keeping your exact voice.',
      zh: '让 AI 像朋友一样只指出 3 处怎么改更好，而不把你的原稿全盘重写成机器腔。'
    },
    analogy: {
      en: 'Like a friend circling two typos with a pen instead of tearing up your letter.',
      zh: '就像朋友拿笔帮你圈出两处别扭的句子，而不是把整封信撕掉重写。'
    },
    example: {
      en: '"Give me 3 quick edits to make my paragraph clearer—do not rewrite the whole thing."',
      zh: '“给我 3 条具体修改建议让这段更清楚，不要帮我全部重写。”'
    }
  },
  {
    id: 'priority-highlight',
    category: 'techniques',
    term: { en: 'Bold What Matters', zh: '把重点加粗标出' },
    simple: {
      en: 'Asking AI to bold deadlines, prices, or warnings so your eyes spot them in 2 seconds.',
      zh: '要求 AI 把日期、金额或踩坑提醒加粗，扫一眼 2 秒就能抓住关键。'
    },
    analogy: {
      en: 'Like using a yellow highlighter on a printed bus schedule.',
      zh: '就像用荧光笔在时刻表上把你要坐的那一班车划出来。'
    },
    example: {
      en: '"Bold every fee, penalty, or cancellation deadline."',
      zh: '“把所有涉及扣费、违约金和截止日期的地方全部加粗。”'
    }
  },
  {
    id: 'persona-test',
    category: 'techniques',
    term: { en: 'Test on a Tough Reader', zh: '模拟挑剔读者试读' },
    simple: {
      en: 'Asking AI to read your message as a busy boss, skeptical judge, or tired customer.',
      zh: '让 AI 假扮成忙碌的老板、挑剔的评委或赶时间的顾客先读一遍你的稿子。'
    },
    analogy: {
      en: 'Like doing a quick dress rehearsal in front of a friend before going on stage.',
      zh: '就像上台前先找朋友当模拟观众试讲一遍，看看哪句听不清。'
    },
    example: {
      en: '"Read this pitch as a tired judge at 4 PM—where would you lose interest?"',
      zh: '“假装你是下午四点很累的评委，读我这段介绍，哪里会让你想走神？”'
    }
  },
  {
    id: 'analogy-ask',
    category: 'techniques',
    term: { en: 'Ask for an Everyday Story', zh: '让它打个生活比方' },
    simple: {
      en: 'Adding "Use a cooking, sports, or shopping story" whenever a topic feels dry or technical.',
      zh: '遇到听不懂的硬核概念，直接加一句“用买菜、做饭或打球的例子给我打个比方”。'
    },
    analogy: {
      en: 'Like turning a dry textbook paragraph into a kitchen story you instantly picture.',
      zh: '就像把干巴巴的说明书变成一个你一听就能脑补画面的厨房故事。'
    },
    example: {
      en: '"Explain credit utilization using a pizza-sharing analogy."',
      zh: '“用几个人分一张披萨的比方讲明白什么是信用额度使用率。”'
    }
  },
  {
    id: 'roleplay-practice',
    category: 'techniques',
    term: { en: 'Conversation Rehearsal', zh: '对话模拟彩排' },
    simple: {
      en: 'Having AI play another person (interviewer, landlord, client) so you practice replying live.',
      zh: '让 AI 扮演房东、面试官或客户，和你一问一答彩排一遍真实对话。'
    },
    analogy: {
      en: 'Like practicing a tricky phone call out loud before dialing.',
      zh: '就像打重要电话之前，自己先模拟练习一遍开场怎么说。'
    },
    example: {
      en: '"Play my landlord and respond when I politely ask to fix the leaky sink."',
      zh: '“请你扮演房东，我来礼貌沟通修水管的事，咱们模拟一轮对话。”'
    }
  },
  {
    id: 'step-constraints',
    category: 'techniques',
    term: { en: 'Pace & Budget Rules', zh: '带上节奏与预算' },
    simple: {
      en: 'Giving real-life limits like "no early mornings" or "under ¥150" so plans fit your life.',
      zh: '做规划时写上“不要太早起”“总预算 150 元内”，方案才不会纸上谈兵。'
    },
    analogy: {
      en: 'Like telling a travel agent you hate waking up at 6 AM before they book tours.',
      zh: '就像报团前先说清楚“我绝对不早起”，不然行程表根本用不上。'
    },
    example: {
      en: '"Plan a relaxed Sunday for two friends who hate crowds and want good tea."',
      zh: '“给两个不喜欢人挤人、想找安静茶馆的朋友排一个周日半日游。”'
    }
  },
  {
    id: 'two-part-ask',
    category: 'techniques',
    term: { en: 'Summary + Action Split', zh: '结论与行动分开给' },
    simple: {
      en: 'Asking for two clear blocks: (1) What happened, and (2) What I should do next.',
      zh: '要求把输出分成清晰的两块：（1）发生了什么；（2）我接下来具体该做什么。'
    },
    analogy: {
      en: 'Like a doctor saying first what the test shows, then the two steps to take at home.',
      zh: '就像医生先用两句话讲明白化验单结果，再列出回家吃药注意啥。'
    },
    example: {
      en: '"Reply in 2 parts: 2-sentence summary + 3 next steps for me."',
      zh: '“分两部分输出：两句话总结核心意思 + 我接下来要做的 3 件事。”'
    }
  },
  {
    id: 'shorten-pass',
    category: 'techniques',
    term: { en: 'The Cut-in-Half Pass', zh: '砍半精简法' },
    simple: {
      en: 'Taking any finished AI draft and saying "Cut this in half while keeping all key facts."',
      zh: '写完后顺手补一句“保持意思不变，字数直接砍半”，立刻变精炼。'
    },
    analogy: {
      en: 'Like trimming fluff off a speech until every single sentence pulls its weight.',
      zh: '就像剪掉发言稿里多余的铺垫，让留下的每一句都干脆有力。'
    },
    example: {
      en: 'Turning a 160-word email into a crisp 70-word message people actually read.',
      zh: '把 200 字的长消息精简成大家一眼能看完的 80 字短消息。'
    }
  },
  {
    id: 'negative-example',
    category: 'techniques',
    term: { en: 'Say What You Don’t Want', zh: '说清不要什么样' },
    simple: {
      en: 'Telling AI what style to avoid ("do not sound like an ad or lecture") steers it fast.',
      zh: '告诉 AI“不要写成广告海报”或“别像家长说教”，能瞬间纠正跑偏画风。'
    },
    analogy: {
      en: 'Like saying "Not too formal—definitely not a wedding toast!"',
      zh: '就像聚会邀请时说：“轻松一点，千万别搞成领导讲话那种风格！”'
    },
    example: {
      en: '"Invite friends to hotpot—do not use hashtags or sound like a flyer."',
      zh: '“约朋友吃火锅——绝对不要出现井号标签或宣传单口吻。”'
    }
  },
  {
    id: 'numbered-questions',
    category: 'techniques',
    term: { en: 'Numbered Questions', zh: '分条标号提问' },
    simple: {
      en: 'Numbering 1, 2, 3 when you ask multiple things so the AI never skips the last one.',
      zh: '同时问两三件事时用 1、2、3 标好序号，AI 就不会漏掉最后那个问题。'
    },
    analogy: {
      en: 'Like writing 1, 2, 3 on a text to a friend so they reply to all three items.',
      zh: '就像微信上一次问三件事标上 123，对方才不容易只回第一条。'
    },
    example: {
      en: '"Please give me: 1) Main idea, 2) Hidden cost, 3) One safer alternative."',
      zh: '“请分三条告诉我：1）核心意思，2）隐藏花费，3）一个更稳妥的替代法。”'
    }
  },
  {
    id: 'target-length',
    category: 'techniques',
    term: { en: 'Match the Platform', zh: '按发送渠道定长度' },
    simple: {
      en: 'Naming where the text goes (WeChat, Slack, SMS, Email) helps AI pick the natural length.',
      zh: '直接说明这段话要发在微信、短信还是邮件里，AI 会自动调整长短和分段。'
    },
    analogy: {
      en: 'A text message is 2 lines; an email has a subject line and 2 short paragraphs.',
      zh: '微信发出去习惯两三行一段，正式邮件才需要标题和落款。'
    },
    example: {
      en: '"Format this as a quick 2-line WeChat reply, not a formal email."',
      zh: '“请按微信上发两行字的感觉来写，不要带邮件抬头和落款。”'
    }
  },
  {
    id: 'one-detail-anchor',
    category: 'techniques',
    term: { en: 'One Real Detail', zh: '放进一个真细节' },
    simple: {
      en: 'Dropping one genuine personal detail into your prompt makes any reply feel 100% real.',
      zh: '在提问里随手塞进一个真实生活细节（比如昨天的天气或某个具体活动），文字立刻变真诚。'
    },
    analogy: {
      en: 'Saying "Thanks for the blueberry muffins" feels way warmer than "Thanks for the gift."',
      zh: '说“谢谢你送的蓝莓玛芬”永远比“谢谢你的礼物”让人觉得走心。'
    },
    example: {
      en: '"Mention it dropped to 8°C today so hotpot sounds extra good."',
      zh: '“顺便提到今天降温到 8 度，约着吃火锅正好暖和。”'
    }
  },

  // =========================================================================
  // STAYING SAFE / SAFETY (25)
  // =========================================================================
  {
    id: 'hallucination',
    category: 'safety',
    term: { en: 'Hallucination (Made-Up Fact)', zh: 'AI 幻觉 (一本正经编造)' },
    simple: {
      en: 'When an AI invents fake quotes, fake book pages, or nonexistent links because it is guessing.',
      zh: 'AI 在不懂装懂时，流畅地编造假数据、假书名甚至不存在的网页链接。'
    },
    analogy: {
      en: 'Like a smooth-talking friend who hates saying "I don’t know" and makes up a street name.',
      zh: '就像一个死要面子的路人，明明不认识路却指着前面编了一个假路名。'
    },
    example: {
      en: 'Always verify book citations, live prices, and legal rules yourself.',
      zh: '论文引用、实时价格和法规条文，务必自己动手核对一遍。'
    }
  },
  {
    id: 'fact-check',
    category: 'safety',
    term: { en: 'Fact-Check', zh: '动手核查 (Fact-Check)' },
    simple: {
      en: 'Checking important numbers, dates, or claims from an AI against a trusted official source.',
      zh: '拿官方网页、原文或可靠资料去核对 AI 说出的关键数字、日期和结论。'
    },
    analogy: {
      en: 'Like checking the sky or official forecast before leaving home without an umbrella.',
      zh: '就像出门不带伞前，先探头看看窗外或查一下官方天气预报。'
    },
    example: {
      en: 'Checking museum hours on its official page instead of relying solely on chat.',
      zh: '出发去博物馆前，在官方小程序确认一遍今天是否闭馆。'
    }
  },
  {
    id: 'privacy',
    category: 'safety',
    term: { en: 'Data Privacy', zh: '保护个人隐私' },
    simple: {
      en: 'Never pasting passwords, ID numbers, bank cards, or real private names into public AI chats.',
      zh: '绝不把密码、身份证号、银行卡、真实住址或客户机密贴进公共 AI 对话框。'
    },
    analogy: {
      en: 'Treat a public AI chat box like a postcard—never write secrets you would not show strangers.',
      zh: '把公共 AI 聊天框当成明信片——不要往上写任何怕被别人看见的秘密。'
    },
    example: {
      en: 'Swap "John Lee, ID 3205..." for "[Client A]" before proofreading a document.',
      zh: '让 AI 帮忙审文档前，先把真实姓名和证件号换成“【客户A】”。'
    }
  },
  {
    id: 'bias',
    category: 'safety',
    term: { en: 'Yes-Man Bias', zh: '一味附和的偏见' },
    simple: {
      en: 'AI often agrees with you too eagerly or leans toward common stereotypes unless you ask for balance.',
      zh: '如果你问得带倾向，AI 往往会顺着你猛夸或带出刻板印象，需要你要求它保持客观。'
    },
    analogy: {
      en: 'Like asking "Isn’t my idea genius?"—most helpers nod instead of warning you.',
      zh: '就像问别人“我的主意是不是绝了？”——对方往往只顾着点头附和。'
    },
    example: {
      en: 'Ask for "3 reasons against my idea and 3 reasons it works" for an honest view.',
      zh: '同时问它“支持这个做法的 3 个理由，和反对它的 3 个理由”。'
    }
  },
  {
    id: 'masking-data',
    category: 'safety',
    term: { en: 'Hide Real Names ([Placeholder])', zh: '脱敏占位符替换' },
    simple: {
      en: 'Replacing real names, phone numbers, and prices with simple tags like [Person A] before asking AI.',
      zh: '贴入邮件或合同时，先把真名、电话、具体门牌号改成【甲方】【电话】再提问。'
    },
    analogy: {
      en: 'Like blurring out license plates before posting a car photo online.',
      zh: '就像发街拍照片到网上之前，先把路人脸和车牌号打上马赛克。'
    },
    example: {
      en: 'Changing "Alice Wang, 138-xxxx" to "[Tenant]" in a rental contract check.',
      zh: '查租房合同时，把真实姓名电话替换成“【租客】”。'
    }
  },
  {
    id: 'medical-caution',
    category: 'safety',
    term: { en: 'Health & Medical Caution', zh: '医疗健康仅作参考' },
    simple: {
      en: 'Never use AI as a doctor or take medicine doses from a chat—use it to prepare questions for your doctor.',
      zh: '绝不拿 AI 当医生看病或照着开药，而是用它帮你想好去医院该问医生哪些问题。'
    },
    analogy: {
      en: 'Like writing a question list before a checkup—helpful prep, never a replacement for a real doctor.',
      zh: '就像去体检前先列好想问医生的清单，是好帮手，但看病必须找真医生。'
    },
    example: {
      en: '"List 4 plain questions I should ask my doctor about these blood test labels."',
      zh: '“帮我列 4 个拿这份化验单去问医生时最该问清楚的问题。”'
    }
  },
  {
    id: 'legal-money-caution',
    category: 'safety',
    term: { en: 'Money & Legal Caution', zh: '理财法律不轻信' },
    simple: {
      en: 'AI can explain contract clauses in plain words, but never blindly trust it for taxes, loans, or legal rulings.',
      zh: 'AI 可以用大白话帮你读懂合同字面意思，但税务、借贷和法律定论必须以专业人士和官方为准。'
    },
    analogy: {
      en: 'Like getting a friend’s quick impression before calling an actual accountant or lawyer.',
      zh: '就像先找懂行朋友帮你扫一眼找重点，真正签字前还是要找专业人士确认。'
    },
    example: {
      en: '"Highlight unusual fees in this lease and list 2 points to ask a real advisor."',
      zh: '“帮我标出这份合同里不常见的收费项，并列出哪 2 条该找专业人士确认。”'
    }
  },
  {
    id: 'scam-check',
    category: 'safety',
    term: { en: 'Scam & Urgency Check', zh: '诈骗话术识别' },
    simple: {
      en: 'Pasting suspicious texts (with your own phone/address removed) to spot fake urgency or trick links.',
      zh: '收到可疑短信时，删掉自己隐私后让 AI 帮你拆解里面的制造恐慌或假冒官方套路。'
    },
    analogy: {
      en: 'Like showing a weird letter to a calm family member before clicking or paying.',
      zh: '就像收到奇怪短信或中奖通知时，先给冷静的家人看一眼再决定点不点。'
    },
    example: {
      en: '"Check this SMS (personal info removed) for common scam pressure tricks."',
      zh: '“帮我分析这条已删掉个人信息的短信，有没有常见电信诈骗的套路？”'
    }
  },
  {
    id: 'deepfake',
    category: 'safety',
    term: { en: 'AI-Faked Photos & Voices', zh: 'AI 合成假图与假声音' },
    simple: {
      en: 'Realistic fake images, videos, or cloned voices made by AI—sometimes used in online scams.',
      zh: '由 AI 生成的以假乱真的照片、视频或模仿熟人声音的语音，有时会被用来行骗。'
    },
    analogy: {
      en: 'Like high-tech Photoshop for video and voice—seeing or hearing alone is no longer instant proof.',
      zh: '就像能对视频和声音做“超强美颜改头换面”，光看照片听语音不能立刻当真。'
    },
    example: {
      en: 'If a friend’s voice urgently asks for money online, hang up and call their saved number directly.',
      zh: '如果网上传来亲友急着借钱的语音，务必挂断直接拨打平时存的手机号核实。'
    }
  },
  {
    id: 'fake-citations',
    category: 'safety',
    term: { en: 'Fake Links & Book Quotes', zh: '假链接与假文献' },
    simple: {
      en: 'AI often invents realistic-looking URLs, paper titles, and page numbers that do not actually exist.',
      zh: 'AI 经常凭感觉拼出看起来特别像真的论文标题、页码或网页网址，其实根本打不开。'
    },
    analogy: {
      en: 'Like writing a street number that looks normal ("124 Oak St") on a street that ends at 90.',
      zh: '就像随口编了一个像模像样的门牌号“幸福路 188 号”，其实那条路总共才到 90 号。'
    },
    example: {
      en: 'Click every link and search every quote before adding it to a school paper or slide.',
      zh: '放进论文或 PPT 前，每一条网址和书名都要亲自点开搜一遍。'
    }
  },
  {
    id: 'live-info-risk',
    category: 'safety',
    term: { en: 'Outdated Prices & Hours', zh: '过期价格与营业时间' },
    simple: {
      en: 'Offline AI chats do not know if a shop closed last month or a ticket price changed today.',
      zh: '普通对话里的 AI 不知道某家店上个月关门没，或者今天门票涨没涨价。'
    },
    analogy: {
      en: 'Like using last year’s printed restaurant menu to check today’s specials.',
      zh: '就像拿着去年印的旧传单来查今天店里还卖不卖这个菜。'
    },
    example: {
      en: 'Check official maps or apps for train times, visa rules, and store hours.',
      zh: '查车次、签证规定和店铺开门时间，一定要看官方地图或官网。'
    }
  },
  {
    id: 'no-passwords',
    category: 'safety',
    term: { en: 'Zero Secrets Rule', zh: '密码证件绝不输入' },
    simple: {
      en: 'A simple golden habit: never paste passwords, PINs, ID cards, or private photos into public AI.',
      zh: '一条最稳的安全底线：密码、验证码、身份证照、银行流水绝不发进任何公共 AI。'
    },
    analogy: {
      en: 'Same rule as never writing your bank PIN on a public café napkin.',
      zh: '就跟绝不把银行卡密码写在咖啡馆餐巾纸上一个道理。'
    },
    example: {
      en: 'Type fake sample numbers if you want AI to help build a spreadsheet formula.',
      zh: '让 AI 帮写表格公式时，随便填几个假数字示例就行，别传真实账目。'
    }
  },
  {
    id: 'work-policy',
    category: 'safety',
    term: { en: 'School & Work Rules', zh: '遵守学校与公司规定' },
    simple: {
      en: 'Always check whether your teacher or workplace allows AI help and whether you should disclose it.',
      zh: '用之前留意学校或公司的规定：哪些部分可以用 AI 辅助，哪些必须声明或独立完成。'
    },
    analogy: {
      en: 'Like checking whether a math test allows a calculator before walking in.',
      zh: '就像进考场前先看清楚这场考试到底允不允许带计算器。'
    },
    example: {
      en: 'Using AI to quiz yourself on flashcards while writing your own final essay.',
      zh: '用 AI 出题帮自己复习巩固，作业观点和正文由自己独立写出。'
    }
  },
  {
    id: 'copyright-care',
    category: 'safety',
    term: { en: 'Originality & Credit', zh: '原创性与署名意识' },
    simple: {
      en: 'Do not ask AI to copy living artists’ exact signatures or claim AI-written work blindly as your own.',
      zh: '不要让 AI 照抄在世创作者的专属风格，正式发布作品时保持诚实与尊重。'
    },
    analogy: {
      en: 'Like tracing someone else’s signature vs. sketching your own original poster.',
      zh: '就像直接临摹别人署名作品和自己构思画一张海报的区别。'
    },
    example: {
      en: 'Ask for clean original styles ("flat blue-green illustration") instead of naming living artists.',
      zh: '画图时描述清楚颜色与风格，而不是点名照抄某位在世画师。'
    }
  },
  {
    id: 'second-opinion',
    category: 'safety',
    term: { en: 'Cross-Check With Source', zh: '找第二个来源交叉印证' },
    simple: {
      en: 'Confirming big facts in two places (AI + official site or textbook) before making a major decision.',
      zh: '做重要决定前，不要只听 AI 一面之词，拿官网、课本或权威报道再印证一次。'
    },
    analogy: {
      en: 'Like checking two weather apps or looking outside before canceling a picnic.',
      zh: '就像取消野餐前，多看一个天气软件再看看天色确认一下。'
    },
    example: {
      en: 'Verifying scholarship eligibility directly on the university’s official notice.',
      zh: '在学校官网正式通知里核对一遍奖学金申请条件。'
    }
  },
  {
    id: 'say-unsure',
    category: 'safety',
    term: { en: 'Permission to Say "I Don’t Know"', zh: '允许 AI 说“我不确定”' },
    simple: {
      en: 'Adding "If you are not sure, tell me" lowers made-up answers because AI stops trying to please you.',
      zh: '在提问里主动加上“不确定的地方直接告诉我不知道”，能大幅减少 AI 硬编。'
    },
    analogy: {
      en: 'Like telling a new coworker "It is totally fine to ask rather than guess."',
      zh: '就像告诉新同事“不懂就直接说不确定，千万别硬着头皮蒙”。'
    },
    example: {
      en: '"Answer only what you are confident about; mark anything uncertain clearly."',
      zh: '“只回答你有把握的部分，任何拿不准的地方请明确标出来。”'
    }
  },
  {
    id: 'check-math',
    category: 'safety',
    term: { en: 'Double-Check Numbers', zh: '算账数字亲自复算' },
    simple: {
      en: 'Chat AI writes words brilliantly but can slip on long multi-step arithmetic—check totals with a calculator.',
      zh: '聊天 AI 很会写文字，但算长串账目或复杂加减有时会算错，总价务必用计算器按一遍。'
    },
    analogy: {
      en: 'Like an eloquent writer doing mental math fast—great with stories, still worth checking the receipt.',
      zh: '就像一个文笔极好的作家心算找零——文章写得棒，小票金额最好还是核一下。'
    },
    example: {
      en: 'Running a quick calculator check on split dinner bills or loan totals.',
      zh: 'AA 聚餐分账或算分期总额时，自己用手机计算器复核一遍。'
    }
  },
  {
    id: 'emotional-balance',
    category: 'safety',
    term: { en: 'Real Human Support', zh: '真实人际支持更重要' },
    simple: {
      en: 'AI is great for organizing thoughts, but real friends, family, and counselors care in ways software cannot.',
      zh: 'AI 可以陪你理清思绪，但真正的情感陪伴和人生大事支持，离不开身边的亲友和专业人士。'
    },
    analogy: {
      en: 'Like journaling in a helpful notebook—great clarity tool, never a substitute for real people.',
      zh: '就像一本会回应你的笔记本，能帮你整理心情，但代替不了真正关心你的人。'
    },
    example: {
      en: 'Using AI to draft how to tell a friend you feel stressed, then actually calling them.',
      zh: '先让 AI 帮理清怎么开口向朋友倾诉压力，然后真正约朋友聊一聊。'
    }
  },
  {
    id: 'prompt-injection-simple',
    category: 'safety',
    term: { en: 'Tricky Hidden Text', zh: '警惕陌生文本里的恶意指令' },
    simple: {
      en: 'Be careful pasting random stranger links or weird files—if an AI starts acting odd, stop and start a fresh chat.',
      zh: '贴入来历不明的网页长文后，如果 AI 突然给出奇怪链接或推销，立刻停止并新开对话。'
    },
    analogy: {
      en: 'Like noticing a suspicious pop-up ad inside an article and closing the tab right away.',
      zh: '就像看文章时突然跳出奇怪的抽奖弹窗，第一时间直接关掉。'
    },
    example: {
      en: 'Never click unknown checkout links an AI echoes from a shady pasted email.',
      zh: '如果分析可疑邮件时 AI 回复里带了陌生链接，绝对不要直接去点。'
    }
  },
  {
    id: 'self-check-list',
    category: 'safety',
    term: { en: 'Human Verification List', zh: '人工复核清单' },
    simple: {
      en: 'Ending important prompts with "List 3 facts I should verify myself before using this."',
      zh: '处理重要任务时，结尾让 AI 列一份“发出去前我自己必须核对的 3 件事”。'
    },
    analogy: {
      en: 'Like a pilot’s 3-item check before takeoff.',
      zh: '就像出门锁门前再看一眼的“水电煤气三项检查”。'
    },
    example: {
      en: '"End with a 3-point checklist of dates or numbers I must verify."',
      zh: '“最后附带 3 条我必须亲自核对的日期或金额清单。”'
    }
  },
  {
    id: 'phishing-defense',
    category: 'safety',
    term: { en: 'Verify on Official App', zh: '回归官方 App 核实' },
    simple: {
      en: 'When checking a scary bank, delivery, or school alert, always open the real official app instead of replying.',
      zh: '遇到银行、快递或学校催办提醒，永远自己打开真正的官方 App 核对，不点陌生短信链接。'
    },
    analogy: {
      en: 'If someone knocks claiming to be from building management, call the front desk number you already trust.',
      zh: '就像有人敲门自称物业，直接打你手机里原本存好的物业前台电话确认最稳。'
    },
    example: {
      en: 'Asking AI what red flags a fake delivery SMS uses, then checking your real shopping app.',
      zh: '让 AI 拆解短信可疑点，再去淘宝或快递官方 App 里查真实物流。'
    }
  },
  {
    id: 'balanced-news',
    category: 'safety',
    term: { en: 'Check Both Sides', zh: '正反观点一起看' },
    simple: {
      en: 'Asking AI to summarize multiple viewpoints on a debate instead of picking one emotional take.',
      zh: '遇到争议话题时，让 AI 把正方和反方的核心理由摆在一起看，不被情绪带偏。'
    },
    analogy: {
      en: 'Like listening to both sides of a story before making up your mind.',
      zh: '就像先听完双方各自怎么说，再做出自己的判断。'
    },
    example: {
      en: '"Summarize the 2 main arguments for and against remote work fairly."',
      zh: '“客观总结支持和反对居家办公各自最有道理的 2 个理由。”'
    }
  },
  {
    id: 'privacy-settings',
    category: 'safety',
    term: { en: 'Chat History & Privacy Controls', zh: '对话隐私开关' },
    simple: {
      en: 'Checking your AI app’s settings to turn off training-on-my-chats or use Temporary Chat for sensitive drafts.',
      zh: '善用 AI 软件设置里的“临时对话”或关闭“用于模型训练”，处理私事更安心。'
    },
    analogy: {
      en: 'Like turning on private browsing mode when checking personal banking on a shared computer.',
      zh: '就像用浏览器查私人信息时顺手打开无痕窗口。'
    },
    example: {
      en: 'Using Temporary Chat when brainstorming personal salary negotiation points.',
      zh: '模拟谈薪话术或整理个人日记思路时开启临时对话。'
    }
  },
  {
    id: 'source-grounding',
    category: 'safety',
    term: { en: 'Quote the Exact Line', zh: '标出原文依据' },
    simple: {
      en: 'Asking AI to quote the exact sentence from your pasted document when flagging a risk.',
      zh: '让 AI 分析合同或长文时，必须把原文里的那一句话原封不动引出来给你看。'
    },
    analogy: {
      en: 'Like asking a friend "Point to the exact paragraph on the page where it says that!"',
      zh: '就像问朋友：“你指给我看，书上到底哪一行写着这句话？”'
    },
    example: {
      en: '"For every fee you find, quote the exact sentence from my contract below."',
      zh: '“每找到一条扣费规定，请把下方合同里的原话直接引用出来。”'
    }
  },
  {
    id: 'safe-sharing',
    category: 'safety',
    term: { en: 'Check Before Sharing', zh: '转发前多看一眼' },
    simple: {
      en: 'Never forwarding an AI-written health or news claim to family groups until you check it is true.',
      zh: '把 AI 写的养生建议或新闻分析发进家庭群前，先花一分钟核实是不是真的，免得误导长辈。'
    },
    analogy: {
      en: 'Like checking the expiration date before sharing snacks with friends.',
      zh: '就像把零食分给大家吃之前，先看一眼保质期。'
    },
    example: {
      en: 'Confirming a food-safety claim on an official health site before sending it to parents.',
      zh: '转发饮食科普给爸妈前，先去权威科普渠道确认一遍。'
    }
  },

  // =========================================================================
  // LEARNING / LEARNING FASTER (25)
  // =========================================================================
  {
    id: 'socratic',
    category: 'learning',
    term: { en: 'Guided Questions (Socratic)', zh: '一步一问私教法' },
    simple: {
      en: 'Telling AI to guide you with small questions instead of dumping the final answer right away.',
      zh: '让 AI 不直接甩出答案，而是每次问你一个小问题，带着你自己想明白。'
    },
    analogy: {
      en: 'Like a gym spotter helping you lift—you build the strength, not the coach.',
      zh: '就像健身教练在旁边点拨保护，真正长力气的是你自己。'
    },
    example: {
      en: '"Quiz me one question at a time and wait for my reply before explaining."',
      zh: '“每次只出 1 道小题，等我回答完再点评，先别直接给答案。”'
    }
  },
  {
    id: 'rubric',
    category: 'learning',
    term: { en: 'Self-Check List (Rubric)', zh: '自检小清单' },
    simple: {
      en: 'Giving AI a tiny checklist to score your practice work or double-check its own reply.',
      zh: '给 AI 一份评分小清单，让它照着帮你检查作业或自我检查一遍再发给你。'
    },
    analogy: {
      en: 'Like checking your suitcase against a packing list before locking the door.',
      zh: '就像出门前对着清单摸一遍钥匙、手机和充电器带齐没。'
    },
    example: {
      en: '"Grade my short paragraph on: Clarity, Warmth, and Short Sentences."',
      zh: '“请按清晰度、语气友好度、句子简短这三点帮我打分并提建议。”'
    }
  },
  {
    id: 'eli12',
    category: 'learning',
    term: { en: 'Explain Like I’m 12', zh: '像给初中生讲一样' },
    simple: {
      en: 'Asking AI to explain a hard college or work topic in super simple words with zero fear.',
      zh: '遇到晦涩的专业知识，直接让 AI“用初中生都能听懂的话”重讲一遍。'
    },
    analogy: {
      en: 'Like taking off heavy academic armor so the main idea shines through clearly.',
      zh: '就像剥掉一层层难啃的外壳，直接把最核心的道理摆到你面前。'
    },
    example: {
      en: '"Explain how inflation affects everyday groceries as if I am 12."',
      zh: '“像给 12 岁孩子讲故事一样，讲明白通货膨胀怎么影响买菜价格。”'
    }
  },
  {
    id: 'flashcards',
    category: 'learning',
    term: { en: 'Instant Flashcards', zh: '秒变记忆闪卡' },
    simple: {
      en: 'Turning your messy study notes into quick Front / Back quiz cards in 10 seconds.',
      zh: '把一堆课堂笔记在 10 秒内变成“正面问题 / 背面答案”的复习小卡片。'
    },
    analogy: {
      en: 'Like having a study buddy write out 20 index cards for you while you grab water.',
      zh: '就像你去倒杯水的功夫，学霸同桌帮你抄好了 20 张背诵卡片。'
    },
    example: {
      en: '"Turn these 10 biology terms into a Question | Simple Answer flashcard table."',
      zh: '“把这 10 个生物名词做成【问题 | 一句话大白话答案】的复习卡片表。”'
    }
  },
  {
    id: 'feynman-check',
    category: 'learning',
    term: { en: 'Explain-It-Back Test', zh: '复述检验法' },
    simple: {
      en: 'You explain what you just learned in your own words, and ask AI what part you missed.',
      zh: '用自己的话把刚学到的内容讲给 AI 听，让它告诉你哪里讲偏了或漏掉了。'
    },
    analogy: {
      en: 'You only truly know a recipe when you can explain how to cook it without looking at the book.',
      zh: '能不看菜谱给朋友讲清楚一道菜怎么做，才算真正学会了。'
    },
    example: {
      en: '"Here is my 3-sentence summary of supply and demand—what did I get wrong?"',
      zh: '“这是我用三句话理解的供需关系，帮我看看哪句理解歪了？”'
    }
  },
  {
    id: 'mistake-coach',
    category: 'learning',
    term: { en: 'Mistake Breakdown', zh: '错题温和拆解' },
    simple: {
      en: 'Pasting a problem you got wrong and asking WHERE your thinking slipped, not just the answer.',
      zh: '把做错的题发给 AI，让它只指出你的思路是在哪一步拐错弯的，而不是直接甩答案。'
    },
    analogy: {
      en: 'Like a coach replaying 5 seconds of video to show why your tennis swing missed.',
      zh: '就像教练回放那 5 秒慢动作，告诉你挥拍是哪一下歪了。'
    },
    example: {
      en: '"Here is my math attempt. Tell me which step went off track and give 1 small hint."',
      zh: '“这是我的解题过程，请告诉我第几步算错了，给 1 个小提示就好。”'
    }
  },
  {
    id: 'language-buddy',
    category: 'learning',
    term: { en: 'Patient Language Partner', zh: '永不嫌烦的外语陪练' },
    simple: {
      en: 'Chatting in English, Spanish, or Chinese with an AI that gently corrects one mistake at a time.',
      zh: '用想学的外语和 AI 聊天，让它每次只温柔帮你纠正最影响意思的那一两处表达。'
    },
    analogy: {
      en: 'Like practicing coffee-shop orders with a friendly local who smiles and helps.',
      zh: '就像在异国咖啡馆遇到一位特别友善的本地店员耐心陪你练对话。'
    },
    example: {
      en: '"Chat with me about weekend plans in simple English and fix my biggest grammar slip."',
      zh: '“用简单英语和我聊周末计划，每轮顺手帮我纠正最明显的一处语法就行。”'
    }
  },
  {
    id: 'analogy-bridge',
    category: 'learning',
    term: { en: 'Hobby Bridge', zh: '用爱好来学新知识' },
    simple: {
      en: 'Asking AI to teach a tough topic using something you already love (soccer, cooking, music).',
      zh: '让 AI 用你已经很熟的爱好（比如踢球、做饭、打游戏）来比喻你想学的新知识。'
    },
    analogy: {
      en: 'Like learning rhythm in music by comparing it to steps in your favorite dance.',
      zh: '就像通过你熟悉的舞步节奏，瞬间听懂复杂的音乐节拍。'
    },
    example: {
      en: '"Teach me basic budgeting using a video-game stamina bar analogy."',
      zh: '“用游戏里的体力条和金币机制，教我怎么合理管好每月生活费。”'
    }
  },
  {
    id: 'mini-quiz',
    category: 'learning',
    term: { en: '3-Question Warmup', zh: '3 道小题热身测验' },
    simple: {
      en: 'Asking for 3 short, fun multiple-choice questions after reading notes so your brain locks it in.',
      zh: '看完笔记后让 AI 马上出 3 道轻松选择题考考自己，记牢的速度翻倍。'
    },
    analogy: {
      en: 'Like testing if a key turns the lock instead of just looking at the key.',
      zh: '就像拿到新钥匙后顺手插进锁孔拧一下，确认真的能开门。'
    },
    example: {
      en: '"Give me 3 quick quiz questions on these notes—hide answers until I reply."',
      zh: '“根据这份笔记出 3 道小测试题——等我答完再公布解析。”'
    }
  },
  {
    id: 'study-plan',
    category: 'learning',
    term: { en: 'Bite-Sized Study Plan', zh: '碎片化学习计划' },
    simple: {
      en: 'Turning a big exam or skill goal into tiny 15-minute daily chunks.',
      zh: '把吓人的考前复习或大目标，拆成每天只花 15 分钟就能完成的小块任务。'
    },
    analogy: {
      en: 'Like climbing a staircase one step at a time instead of trying to jump two floors.',
      zh: '就像走楼梯一阶一阶往上迈，而不是盯着五楼发愁。'
    },
    example: {
      en: '"Make a calm 5-day review plan (20 mins/day) for these 4 chapters."',
      zh: '“把这 4 章内容排成一个轻松的 5 天复习计划，每天只要 20 分钟。”'
    }
  },
  {
    id: 'memory-hook',
    category: 'learning',
    term: { en: 'Memory Hook', zh: '趣味记忆口诀' },
    simple: {
      en: 'Asking AI for a funny rhyme, acronym, or picture story so dry lists stick in your head.',
      zh: '遇到死记硬背的清单，让 AI 编一个顺口溜、谐音梗或画面故事帮你一次记住。'
    },
    analogy: {
      en: 'Like humming a catchy tune to remember the order of the alphabet.',
      zh: '就像小时候靠唱字母歌一辈子都忘不掉 26 个字母顺序。'
    },
    example: {
      en: '"Give me a fun visual memory trick to remember these 4 prompt steps."',
      zh: '“帮我想个好记的顺口溜或画面，记住写好提示词的这 4 个步骤。”'
    }
  },
  {
    id: 'zoom-out',
    category: 'learning',
    term: { en: 'Big Picture First', zh: '先看全景再看细节' },
    simple: {
      en: 'Asking "Give me the 3-sentence big picture first" before diving into heavy details.',
      zh: '学新东西前先说一句“先用三句话告诉我全貌是干嘛的”，脑子里有地图就不容易晕。'
    },
    analogy: {
      en: 'Like looking at the puzzle box lid before sorting the 500 tiny pieces.',
      zh: '就像拼 500 块拼图前，先把盒子正面的完整图案看清楚。'
    },
    example: {
      en: '"Give me the big picture of how solar panels power a home in 3 sentences."',
      zh: '“先用 3 句话讲清楚太阳能板是怎么给家里供电的整体过程。”'
    }
  },
  {
    id: 'zoom-in',
    category: 'learning',
    term: { en: 'Zoom Into One Part', zh: '只追问卡住的那一步' },
    simple: {
      en: 'Saying "Wait—zoom in only on step 2" whenever one piece feels confusing.',
      zh: '看到第 2 步没懂时直接打断追问：“停一下，只把第 2 步掰开揉碎讲给我听。”'
    },
    analogy: {
      en: 'Like pinching to zoom in on one intersection on a city map.',
      zh: '就像在手机地图上双指放大，只看清眼前这一个十字路口怎么走。'
    },
    example: {
      en: '"Hold on, explain just step 2 slower with a quick concrete example."',
      zh: '“等一下，请只针对第 2 步放慢讲一遍，并配一个具体例子。”'
    }
  },
  {
    id: 'real-example-learn',
    category: 'learning',
    term: { en: 'Learn From Examples', zh: '看 3 个真例子秒懂' },
    simple: {
      en: 'Asking for 3 short real-world examples instead of more abstract definitions.',
      zh: '概念越看越晕时，让它停下定义，直接给你举 3 个生活中真能遇到的例子。'
    },
    analogy: {
      en: 'Seeing 3 different chairs explains "chair" faster than reading a 200-word dictionary entry.',
      zh: '直接看 3 把不同椅子，比背 200 字的“椅子定义”快得多。'
    },
    example: {
      en: '"Stop defining compound interest—show me 3 quick ¥1,000 savings examples."',
      zh: '“先别背定义，直接算 3 个 1000 块钱存几年的真实例子给我看。”'
    }
  },
  {
    id: 'compare-concepts',
    category: 'learning',
    term: { en: 'Spot the Difference', zh: '易混概念放一起对比' },
    simple: {
      en: 'Putting two look-alike ideas side by side in a table so you never mix them up again.',
      zh: '把两个老搞混的词丢给 AI 做成对比表，一秒分清谁是谁。'
    },
    analogy: {
      en: 'Like placing baking soda and baking powder next to each other to compare labels.',
      zh: '就像把盐和白糖罐摆在一起看区别，以后再也不会放错。'
    },
    example: {
      en: '"Compare Debit Card vs. Credit Card in a 3-row table with 1 tip each."',
      zh: '“用三行小表格对比储蓄卡和信用卡的区别，每项配一句贴士。”'
    }
  },
  {
    id: 'skill-ladder',
    category: 'learning',
    term: { en: '3-Level Ladder', zh: '由浅入深三阶讲法' },
    simple: {
      en: 'Asking AI to explain one idea at Level 1 (Kid), Level 2 (Beginner), and Level 3 (Pro).',
      zh: '让 AI 把同一个知识分成“小学生版 / 成年新手版 / 进阶版”三层来讲，自己挑着读。'
    },
    analogy: {
      en: 'Like walking from the shallow end of the pool to the deep end at your own pace.',
      zh: '就像从泳池浅水区慢慢走到深水区，完全按自己的节奏适应。'
    },
    example: {
      en: '"Explain Wi-Fi in 3 levels: 10-year-old, everyday adult, and curious hobbyist."',
      zh: '“按 10 岁小孩、普通成年人、科技爱好者三个难度讲一遍什么是 Wi-Fi。”'
    }
  },
  {
    id: 'software-coach',
    category: 'learning',
    term: { en: 'Click-by-Click Software Help', zh: '手把手软件操作指导' },
    simple: {
      en: 'Asking AI which exact menu or formula to click in Excel, Canva, or phone settings.',
      zh: '不会用表格公式、修图软件或手机设置时，让 AI 一步步写出“先点哪个按钮、再点哪里”。'
    },
    analogy: {
      en: 'Like having a tech-savvy friend sit next to you pointing at the right menu.',
      zh: '就像懂电脑的朋友坐在旁边，指着屏幕告诉你“点左上角那个图标”。'
    },
    example: {
      en: '"Walk me through making a Pivot Table in Excel using plain button names."',
      zh: '“用中文菜单名字，手把手教我在表格里怎么点出数据透视表。”'
    }
  },
  {
    id: 'reading-prep',
    category: 'learning',
    term: { en: 'Pre-Reading Map', zh: '读书前先拿导览图' },
    simple: {
      en: 'Asking AI for 3 questions to keep in mind BEFORE reading a tough chapter.',
      zh: '啃难读的书或长报告前，先让 AI 给你 3 个“带着去读的问题”，看书立刻有抓手。'
    },
    analogy: {
      en: 'Like reading the museum highlight map before walking into a huge gallery.',
      zh: '就像进大博物馆前先拿一张“必看三件镇馆之宝”导览卡。'
    },
    example: {
      en: '"Give me 3 guiding questions to look for while I read this chapter."',
      zh: '“在我读这一章之前，给我 3 个可以带着思考的问题。”'
    }
  },
  {
    id: 'oral-prep',
    category: 'learning',
    term: { en: 'Presentation Q&A Practice', zh: '演讲答辩预演' },
    simple: {
      en: 'Sharing your slide notes and asking AI to throw 3 realistic audience questions at you.',
      zh: '把你的汇报提纲发给 AI，让它模拟观众或老师提 3 个问题帮你提前练答辩。'
    },
    analogy: {
      en: 'Like practicing penalty kicks with a teammate before the big match.',
      zh: '就像比赛前和队友先练几脚射门，上场心里更有底。'
    },
    example: {
      en: '"Ask me 3 questions a curious classmate might raise after my 3-minute talk."',
      zh: '“听完我这 3 分钟展示，同学最可能举手问哪 3 个问题？”'
    }
  },
  {
    id: 'simplify-jargon',
    category: 'learning',
    term: { en: 'Jargon Translator', zh: '黑话翻译器' },
    simple: {
      en: 'Pasting confusing school, medical, or bank letters and asking for a 3-bullet plain translation.',
      zh: '遇到满篇看不懂的银行通知、保险说明或论文段落，直接丢给 AI 翻成三句人话。'
    },
    analogy: {
      en: 'Like turning dense fine print into three clear sticky notes.',
      zh: '就像把密密麻麻的小字说明书变成三张清晰的大字便利贴。'
    },
    example: {
      en: '"Translate this dense paragraph into plain everyday language with 3 bullets."',
      zh: '“把下面这段拗口的文字翻译成三条谁都能看懂的大白话。”'
    }
  },
  {
    id: 'cheat-trap',
    category: 'learning',
    term: { en: 'Copy Trap vs. Real Skill', zh: '警惕“直接抄答案”陷阱' },
    simple: {
      en: 'Letting AI solve homework for you leaves you stuck on test day—use it to explain and quiz instead.',
      zh: '让 AI 直接替你写完作业，考试当天还是不会；把它当陪练和讲解员才真长本事。'
    },
    analogy: {
      en: 'Watching someone else lift weights at the gym does not make your arms stronger.',
      zh: '站在旁边看教练替你举铁，自己胳膊上不会长出一克肌肉。'
    },
    example: {
      en: 'Say "Give me a hint for step 1" instead of "Solve this whole worksheet."',
      zh: '问“第一步该怎么破题给个提示”，而不是“把整张卷子做完发我”。'
    }
  },
  {
    id: 'feedback-loop',
    category: 'learning',
    term: { en: '1-Thing-to-Fix Focus', zh: '每次只改一个重点' },
    simple: {
      en: 'Asking AI for the single most important improvement instead of 15 overwhelming nitpicks.',
      zh: '与其让 AI 挑出 15 条毛病让人挫败，不如问“最值得先改的 1 个地方是什么”。'
    },
    analogy: {
      en: 'Like fixing the flat tire before worrying about polishing the hubcaps.',
      zh: '就像先补好漏气的轮胎，再去考虑擦亮轮毂。'
    },
    example: {
      en: '"What is the #1 thing I can change to make this resume summary stronger?"',
      zh: '“要让这段简历自我介绍更有说服力，最关键要改的 1 处是什么？”'
    }
  },
  {
    id: 'curiosity-chain',
    category: 'learning',
    term: { en: 'Follow Your Curiosity', zh: '顺着好奇心连续追问' },
    simple: {
      en: 'Ending a good lesson by asking "What is the most surprising thing related to this?"',
      zh: '听懂一个知识点后，顺手问一句“关于这件事，最让人意想不到的一点是什么？”，学得最开心。'
    },
    analogy: {
      en: 'Like chatting with an enthusiastic museum guide after the main tour ends.',
      zh: '就像逛完展馆后，又多问了讲解员一句“这背后还有什么冷知识？”。'
    },
    example: {
      en: '"Now that I get how headphones cancel noise, what is one surprising everyday use?"',
      zh: '“我懂了降噪耳机怎么消音，这种原理在生活里还有什么意想不到的用法？”'
    }
  },
  {
    id: 'daily-recap',
    category: 'learning',
    term: { en: '1-Minute End Recap', zh: '结束前 1 分钟复盘' },
    simple: {
      en: 'Asking AI to summarize the 3 things you learned at the end of a study chat.',
      zh: '学完一轮聊天后，让 AI 总结“今天我们一起搞懂了哪 3 个核心收获”方便保存。'
    },
    analogy: {
      en: 'Like writing 3 bullet takeaways on a sticky note before closing your book.',
      zh: '就像合上书之前，在便签纸上记下今天最值钱的三句话。'
    },
    example: {
      en: '"Wrap up our chat into 3 short takeaways I can save in my notes."',
      zh: '“把咱们刚才聊的内容浓缩成 3 句精华总结，方便我存进笔记。”'
    }
  },
  {
    id: 'teach-back-game',
    category: 'learning',
    term: { en: 'Teach Humi / Role Reversal', zh: '角色互换：你当老师讲' },
    simple: {
      en: 'Pretending the AI is a curious beginner and teaching the topic to it—great test of mastery.',
      zh: '让 AI 假装什么都不懂的新手，由你来给它讲一遍，讲通了说明你彻底掌握了。'
    },
    analogy: {
      en: 'Like explaining a board game’s rules to a friend before you start playing.',
      zh: '就像开局前由你来给新朋友讲清楚桌游规则，讲顺了就代表全会了。'
    },
    example: {
      en: '"Pretend you are a beginner—ask me questions while I explain how prompts work."',
      zh: '“请你假装完全不懂 AI 的新手，我来给你讲怎么提问，你随时打断问我问题。”'
    }
  }
];

export const GLOSSARY_MAP = Object.fromEntries(GLOSSARY_TERMS.map((item) => [item.id, item]));

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Converts [[term_id|Display Text]] inside plain copy into clickable dotted-underline glossary buttons.
 */
export function renderRichText(text, lang = 'en') {
  const safe = escapeHtml(text || '');
  return safe.replace(/\[\[([a-z0-9-]+)\|([^\]]+)\]\]/gi, (_, termId, label) => {
    const exists = Boolean(GLOSSARY_MAP[termId]);
    if (!exists) return label;
    const title = lang === 'zh' ? '点击查看大白话解释' : 'Tap to explain';
    return `<button type="button" class="glossary-term" data-term="${termId}" title="${title}">${label}</button>`;
  });
}
