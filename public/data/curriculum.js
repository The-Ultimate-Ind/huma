// 5-Unit "Daily Productivity Outcomes" curriculum (EN + ZH) with persona-swapped scenarios
// Every unit has 3 playable nodes:
//   n1: spot_flaw (Spot the Flaw / Hallucination)
//   n2: prompt_blocks (Prompt Block Builder)
//   n3: boss_challenge (Live AI Boss Mission + AI Coach Scorecard + Pro Prompt Upgrade)

export const UNITS_BASE = [
  {
    id: 'u1',
    number: 1,
    color: 'blue',
    humiMood: 'wave',
    humiTip: {
      en: 'Share who you are & how warm to sound—AI drops the robot voice right away!',
      zh: '告诉 AI 你是谁、说话要多自然，它立刻就会改口像真人聊天！'
    },
    title: {
      en: 'Write Like a Real Person',
      zh: '写出像真人的自然文字'
    },
    subtitle: {
      en: 'Say who you are, set the mood, and keep messages short and friendly',
      zh: '说清身份、定好语气，写出简短真挚的好文字'
    },
    teachIntro: {
      en: {
        card1: {
          title: 'Why AI often sounds stiff (and the 5-second fix)',
          explain: 'When you only type a short order like "Write email for extension", AI does not know who you are or who is reading—so it falls back on stiff, fake-sounding templates.',
          beforeLabel: 'Before · Weak Ask',
          beforeText: '"Write email to professor for extension." -> Result: "Dear Esteemed Professor, I hope this message finds you well..."',
          afterLabel: 'After · Clear Ask',
          afterText: '"I am a freshman with a fever. Write a calm 3-sentence note asking for 2 extra days—keep it natural."'
        },
        liveSwitches: {
          basePrompt: 'Write email to professor for extension.',
          baseReply: 'Dear Esteemed Professor, I hope this email finds you in splendid health. I am writing to formally request a deadline extension...',
          switches: [
            { id: 's1', label: '+ Add Who I Am', promptAdd: 'I am a freshman in Bio 101 with a sudden fever.', replyResult: 'Dear Professor, I am a freshman in your Bio 101 class and came down with a fever today...' },
            { id: 's2', label: '+ Warm Natural Mood', promptAdd: 'Use a calm, sincere tone with zero stiff buzzwords.', replyResult: 'Hi Professor Lee, I am in Bio 101 and came down with a fever today, so I wanted to ask for 2 extra days...' },
            { id: 's3', label: '+ Keep It Short (3 Lines)', promptAdd: 'Keep it to 3 short sentences and mention I already finished the outline.', replyResult: 'Hi Professor Lee — I am in Bio 101 and woke up with a fever today. I already finished my outline, and would really appreciate 2 extra days so I can hand in solid work on Thursday!' }
          ]
        },
        card2: {
          title: 'The 3-Part Human Message Recipe',
          explain: 'Whenever you ask AI to write a note, email, or reply, drop in these 3 simple pieces:',
          recipe: [
            'Who is speaking & why (your real situation in 1 quick line).',
            'How it should feel (warm, casual, calm—and tell it to skip stiff filler words).',
            'How short to keep it (like "3 sentences" or "under 70 words") plus 1 real detail.'
          ]
        }
      },
      zh: {
        card1: {
          title: '为什么 AI 写话总是很僵硬？（5 秒看懂原因）',
          explain: '当你只写“写邮件申请延期”时，AI 不知道你是谁、写给谁看，只能套用最生硬的客套模板。',
          beforeLabel: '改进前 · 太含糊',
          beforeText: '“写邮件给教授申请延期。” -> 回复：“尊敬的教授您好，见信如晤，特此致函……”',
          afterLabel: '改进后 · 清楚自然',
          afterText: '“我是大一新生昨晚发烧了。帮我写 3 句真诚的话申请晚交两天，口吻平实别客套。”'
        },
        liveSwitches: {
          basePrompt: '写邮件给教授申请延期。',
          baseReply: '尊敬的教授您好：见信如晤，在此怀着无比诚挚的心情向您申请作业延期……',
          switches: [
            { id: 's1', label: '+ 说明我是谁', promptAdd: '我是生物 101 班大一新生，昨晚突然发烧。', replyResult: '尊敬的老师：我是生物 101 班的大一新生，昨晚突然发烧，特此申请延期提交作业……' },
            { id: 's2', label: '+ 语气自然不客套', promptAdd: '语气平实真诚，不要说空洞客套话。', replyResult: '老师您好，我是生物 101 班的同学，昨晚突然发烧实在有些难受，想向您申请晚交两天……' },
            { id: 's3', label: '+ 限制 3 句话', promptAdd: '控制在 3 句话以内，并提到我已经写完大纲了。', replyResult: '老师您好，我是生物 101 班的同学，昨晚突然发烧想申请晚交两天。大纲我已经全部写完，周四前一定准时交上完整版，谢谢老师！' }
          ]
        },
        card2: {
          title: '写出“像真人”文字的 3 个小秘诀',
          explain: '以后让 AI 帮写任何消息或邮件，只要顺手带上这 3 小块：',
          recipe: [
            '说明你是谁、为什么发（用一句话交代真实情况）。',
            '定好说话语气（比如温和、像平时聊天，要求不要写空洞套话）。',
            '限制长度（比如“3句话”或“70字以内”），并加上 1 个真实小细节。'
          ]
        }
      }
    },
    nodes: {
      n1: {
        id: 'u1-n1',
        type: 'spot_flaw',
        xp: 15,
        title: { en: 'Spot the Robotic Reply', zh: '揪出“机器人味”回答' },
        personaCopy: {
          student: {
            question: {
              en: 'You asked AI to email your professor asking for a 2-day extension. Why does this [[prompt|prompt]] produce a stiff, obvious AI reply?\n\n"Write email to professor for extension."',
              zh: '你让 AI 帮写一封邮件向教授申请作业延期两天。为什么下面这条[[prompt|提示词]]会写出满满“机器味”的僵硬邮件？\n\n“写邮件给教授申请延期。”'
            }
          },
          worker: {
            question: {
              en: 'You asked AI to write a quick Slack update declining a Friday meeting. Why does this [[prompt|prompt]] produce stiff corporate jargon?\n\n"Write message declining Friday meeting."',
              zh: '你让 AI 写一条工作群消息婉拒周五会议。为什么下面这条[[prompt|提示词]]会写出生硬的官话套话？\n\n“写消息拒绝周五会议。”'
            }
          },
          curious: {
            question: {
              en: 'You asked AI to write a warm birthday note for your neighbor. Why does this [[prompt|prompt]] sound like a formal greeting card robot?\n\n"Write a birthday message for my neighbor."',
              zh: '你让 AI 给邻居写一条温暖的生日祝福。为什么下面这条[[prompt|提示词]]写出来像冰冷的官方贺卡？\n\n“给邻居写一条生日祝福。”'
            }
          }
        },
        options: {
          en: [
            { id: 'a', text: 'It is missing Context, Tone, and length Constraints—so AI defaults to stiff filler.', correct: true },
            { id: 'b', text: 'The prompt is too polite and needs exclamation marks.', correct: false },
            { id: 'c', text: 'AI cannot write emails or short messages under 100 words.', correct: false }
          ],
          zh: [
            { id: 'a', text: '缺少背景信息、语气风格和字数限制，AI 只能套用最千篇一律的模板。', correct: true },
            { id: 'b', text: '提示词不够礼貌，需要多加几个感叹号。', correct: false },
            { id: 'c', text: 'AI 写不了 100 字以内的短消息或邮件。', correct: false }
          ]
        },
        explanation: {
          en: 'When you skip [[context|Context]], [[tone|Tone]], and [[constraints|Constraints]], AI guesses the safest corporate template. Tell it who you are, how warm to sound, and how short to keep it!',
          zh: '如果你不给[[context|背景信息]]、[[tone|语气风格]]和[[constraints|限制条件]]，AI 就会猜一个最保险的官方模板。告诉它你是谁、语气要多自然、控制在几句话！'
        },
        upgradeStep: {
          en: {
            weakPrompt: 'Write email to professor for sick leave.',
            weakReply: 'Dear Esteemed Professor, I hope this message finds you in splendid health. I regret to inform you of my temporary indisposition...',
            chips: [
              {
                id: 'c1',
                label: '+ Add Who I Am & Situation',
                addText: 'I am a sophomore in Bio 101 who woke up with a fever today.',
                replyBoost: 'Dear Professor, I am in your Bio 101 class and woke up with a fever today, so I cannot attend lecture...'
              },
              {
                id: 'c2',
                label: '+ Polite, Natural 3-Sentence Limit',
                addText: 'Keep it to 3 warm, natural sentences—no stiff buzzwords—and mention I will get notes from a classmate.',
                replyBoost: 'Hi Professor Lee — I am in your 2 PM Bio 101 class and woke up with a fever today, so I need to rest. I already asked a classmate for today’s notes and will submit Friday’s homework on time. Thank you for understanding!'
              }
            ]
          },
          zh: {
            weakPrompt: '写邮件给教授请病假。',
            weakReply: '尊敬的教授阁下：见信如晤，祈愿安康。学生因今日偶感微恙，特此呈函恳请准假……',
            chips: [
              {
                id: 'c1',
                label: '+ 加上我是谁与真实情况',
                addText: '我是周三下午生物课的大二学生，今天突发发烧。',
                replyBoost: '尊敬的老师：我是周三下午生物课的大二学生，今天突发发烧无法到堂上课……'
              },
              {
                id: 'c2',
                label: '+ 自然礼貌且限 3 句话',
                addText: '控制在 3 句真诚自然的话以内，别用客套官话，说明我会找同学补笔记。',
                replyBoost: '老师您好，我是今天下午生物课的同学，早起突然发烧需要请假休息一天。课堂笔记我已拜托同班同学帮忙整理，本周作业也会按时提交，谢谢老师体谅！'
              }
            ]
          }
        }
      },
      n2: {
        id: 'u1-n2',
        type: 'prompt_blocks',
        xp: 20,
        title: { en: 'Build a Human-Sounding Prompt', zh: '拼出自然不尴尬的提示词' },
        personaCopy: {
          student: {
            instruction: {
              en: 'Assemble the best [[prompt|prompt]] to ask your professor for a 48-hour extension:',
              zh: '把积木拼成一条高质量[[prompt|提示词]]，向教授真诚申请延期 48 小时：'
            },
            blocks: {
              en: [
                { id: 'b1', text: 'I am a sophomore in Bio 101 with a sudden fever.' },
                { id: 'b2', text: 'Draft a respectful 4-sentence email asking for a 48-hour extension.' },
                { id: 'b3', text: 'Use a calm, sincere tone—no dramatic apologies or buzzwords.' },
                { id: 'b4', text: 'Mention I already finished the outline and will submit Thursday.' },
                { id: 'd1', text: 'Make it 500 words long with fancy Latin phrases.', distractor: true }
              ],
              zh: [
                { id: 'b1', text: '我是生物课大二学生，昨晚突然发烧。' },
                { id: 'b2', text: '帮我写一封礼貌的 4 句话邮件，申请延期 48 小时提交。' },
                { id: 'b3', text: '语气真诚平实，不要过度煽情或说空洞套话。' },
                { id: 'b4', text: '说明我已经完成了大纲，周四前一定交。' },
                { id: 'd1', text: '写足 500 字，多用高深华丽的排比句。', distractor: true }
              ]
            },
            answerOrder: ['b1', 'b2', 'b3', 'b4']
          },
          worker: {
            instruction: {
              en: 'Assemble the best [[prompt|prompt]] to decline a non-urgent meeting politely:',
              zh: '把积木拼成一条高质量[[prompt|提示词]]，礼貌婉拒一个非紧急会议：'
            },
            blocks: {
              en: [
                { id: 'b1', text: 'I am a product coordinator protecting deep-work time for a client deadline.' },
                { id: 'b2', text: 'Write a 3-sentence Slack reply declining Friday’s optional sync.' },
                { id: 'b3', text: 'Keep the tone friendly and clear—avoid stiff words like "synergy".' },
                { id: 'b4', text: 'Offer to read the meeting notes and add comments by 4 PM.' },
                { id: 'd1', text: 'Write a vague multi-paragraph excuse.', distractor: true }
              ],
              zh: [
                { id: 'b1', text: '我是产品协调专员，周五需要专注赶一个客户交付。' },
                { id: 'b2', text: '写一条 3 句话的群聊回复，婉拒周五的可选同步会。' },
                { id: 'b3', text: '语气友好直接，不要出现“协同”“赋能”等公文套话。' },
                { id: 'b4', text: '主动提出会后看纪要并在下午四点前补充意见。' },
                { id: 'd1', text: '写一大段含糊不清的长篇借口。', distractor: true }
              ]
            },
            answerOrder: ['b1', 'b2', 'b3', 'b4']
          },
          curious: {
            instruction: {
              en: 'Assemble the best [[prompt|prompt]] for a warm neighbor thank-you note:',
              zh: '把积木拼成一条高质量[[prompt|提示词]]，给邻居写一封温暖的感谢卡片：'
            },
            blocks: {
              en: [
                { id: 'b1', text: 'My retired neighbor Mrs. Lin watered my plants while I traveled.' },
                { id: 'b2', text: 'Write a warm 3-sentence handwritten card thanking her.' },
                { id: 'b3', text: 'Keep the tone casual and neighborly—like a real person speaking.' },
                { id: 'b4', text: 'Mention the homemade cookies I left at her door.' },
                { id: 'd1', text: 'Format as a formal legal letter with bullet points.', distractor: true }
              ],
              zh: [
                { id: 'b1', text: '我出差时，退休邻居林阿姨帮我照看了阳台植物。' },
                { id: 'b2', text: '帮我写一段温暖的 3 句话手写感谢卡片。' },
                { id: 'b3', text: '口吻自然亲切，像邻里之间平时聊天那样。' },
                { id: 'b4', text: '顺便提到我在她门口放了一盒自制曲奇。' },
                { id: 'd1', text: '写成带编号列表的正式商务公函。', distractor: true }
              ]
            },
            answerOrder: ['b1', 'b2', 'b3', 'b4']
          }
        },
        explanation: {
          en: 'Notice the winning formula: [[context|Context]] -> Task & Length -> [[tone|Tone]] -> Specific detail. That single detail makes any [[output|AI output]] sound unmistakably human.',
          zh: '记住这个黄金公式：[[context|背景]] -> 任务与长度 -> [[tone|语气]] -> 一个真实细节。哪怕只加一个生活细节，[[output|输出结果]]就会立刻像真人写的！'
        }
      },
      n3: {
        id: 'u1-n3',
        type: 'boss_challenge',
        xp: 40,
        title: { en: 'Practice: Write Like a Human', zh: '实战：写出像真人的消息' },
        personaCopy: {
          student: {
            brief: {
              en: 'Write a live [[prompt|prompt]] asking AI to introduce you to a campus club leader you admire—without sounding robotic, under 70 words, mentioning one genuine detail.',
              zh: '写一条真实[[prompt|提示词]]，让 AI 帮你给心仪的社团负责人发一条自我介绍消息：要求像真人聊天、不超过 70 字、包含一个真实兴趣细节。'
            },
            starters: {
              en: [
                'I am a first-year student...',
                'Keep it under 70 words, warm casual tone...',
                'Avoid corporate buzzwords; mention I loved their poster workshop...'
              ],
              zh: [
                '我是一名大一新生，想加入设计社团...',
                '语气真诚自然，控制在 70 字以内...',
                '不要用客套官话，提到我特别喜欢他们上周的海报工作坊...'
              ]
            },
            hint: {
              en: 'Include: (1) who you are, (2) 1 specific detail about the club, (3) word limit + "sound casual, no buzzwords".',
              zh: '提示：写明（1）你的身份、（2）社团吸引你的一个具体细节、（3）字数限制和“口语化、不要套话”。'
            },
            proPrompt: {
              en: 'I am a first-year design student messaging the organizer of the Campus Photo Club on WeChat. Write a friendly 3-sentence intro (under 65 words) saying I loved their street-photography walk last weekend and want to volunteer at the next event. Sound warm and natural—zero stiff greetings or clichés.',
              zh: '我是一名大一设计系学生，想在微信上联系校园摄影社团长。帮我写一段 3 句话的友好自我介绍（65字以内），提到我非常喜欢上周末的城市扫街活动，希望能报名下次活动的志愿者。语气像平时同学聊天一样自然，不要出现“久仰大名”“赋能”等套话。'
            },
            proWhy: {
              en: 'It gives the platform (WeChat), exact [[constraints|length constraint]], a specific real event, and bans clichés directly.',
              zh: '明确了发送平台（微信）、严格字数[[constraints|限制]]、真实活动细节，并直接禁止了套话。'
            }
          },
          worker: {
            brief: {
              en: 'Write a live [[prompt|prompt]] asking AI to draft a short follow-up email to someone you met at an industry meetup—warm, under 80 words, zero cheesy sales language.',
              zh: '写一条真实[[prompt|提示词]]，让 AI 帮你给行业沙龙刚认识的新朋友写一封跟进邮件：语气真诚、80字以内、绝不出现推销味。'
            },
            starters: {
              en: [
                'I met a UX designer at a Suzhou tech meetup...',
                'Draft a 3-sentence follow-up under 80 words...',
                'Warm, human tone—no "touch base" or "synergy"...'
              ],
              zh: [
                '我在苏州一次产品沙龙上认识了一位体验设计师...',
                '帮我写 3 句话的跟进邮件，80 字以内...',
                '口吻轻松自然，禁用“保持联系”“资源整合”等推销套话...'
              ]
            },
            hint: {
              en: 'Name who you met, 1 topic you actually discussed, a clear light next step (coffee/link), and a word limit.',
              zh: '提示：说明你们聊过的一个具体话题、一个轻松的下一步邀请（如喝杯咖啡），加上字数和禁用词限制。'
            },
            proPrompt: {
              en: 'I met Maya, a UX researcher, at yesterday’s Suzhou product meetup where we talked about accessible apps for seniors. Write a warm 3-sentence follow-up email (under 75 words) sharing the article I promised and asking if she is free for a 20-minute coffee next week. Natural human tone—avoid "touch base", "synergy", or sales language.',
              zh: '我昨天在苏州产品沙龙上认识了用户体验研究员 Maya，我们聊到适老化应用设计。请写一封温暖的 3 句话跟进邮件（75字以内），附上我答应分享的文章链接，并问她下周是否有空喝杯 20 分钟咖啡。语气自然真诚，不要出现推销腔或官话。'
            },
            proWhy: {
              en: 'Specific topic + specific ask (20-minute coffee) + banned words keeps the [[output|output]] crisp and genuinely personal.',
              zh: '具体话题 + 明确的轻量邀约（20分钟咖啡）+ 禁用套话列表，让[[output|输出]]既体面又真实。'
            }
          },
          curious: {
            brief: {
              en: 'Write a live [[prompt|prompt]] asking AI to draft a short message inviting 3 friends for hotpot this Saturday—playful, short, and not sounding like an event flyer.',
              zh: '写一条真实[[prompt|提示词]]，让 AI 帮你写一条微信群消息，约三位好友这周六吃火锅：口吻轻松有趣，80字以内，不要像广告海报。'
            },
            starters: {
              en: [
                'Write a group chat invite for 3 close friends...',
                'This Saturday 7 PM hotpot near Jinji Lake...',
                'Casual, funny tone under 60 words, no hashtags or emojis overload...'
              ],
              zh: [
                '帮我在闺蜜/兄弟群里发一条周六晚七点金鸡湖吃火锅的邀约...',
                '控制在 60 字以内，口吻幽默随意...',
                '不要像宣传单或广告文案，加上一句“不来的请自罚一杯奶茶”...'
              ]
            },
            hint: {
              en: 'Tell AI who the message is for (3 close friends), when/where, and explicitly tell it NOT to sound like an advertisement.',
              zh: '提示：告诉 AI 接收者是三位熟人、时间和地点，并明确要求“不要像活动海报或广告”。'
            },
            proPrompt: {
              en: 'Write a short, playful WeChat group message inviting 3 close friends to hotpot this Saturday at 7 PM because the weather just dropped to 8 degrees. Keep it under 55 words, sound like a real friend texting, and include zero corporate hype, hashtags, or exclamation-mark overload.',
              zh: '写一条简短好玩的微信群消息，趁这周降温到 8 度，约三位铁哥们这周六晚七点去吃火锅。控制在 55 字以内，像真人随手发的口吻，绝对不要有广告腔、井号标签或满屏感叹号。'
            },
            proWhy: {
              en: 'Giving the reason (8-degree weather) and banning hashtags forces the AI out of generic flyer mode.',
              zh: '加入了真实理由（降温到 8 度）并禁用广告标签，彻底避开了 AI 常见的宣传体。'
            }
          }
        },
        criteria: {
          en: ['Clear Who & Why', 'Friendly Human Tone', 'Short Length or Real Detail'],
          zh: ['说明身份与原因', '自然亲切的语气', '字数限制或真实细节']
        }
      }
    }
  },
  {
    id: 'u2',
    number: 2,
    color: 'teal',
    humiMood: 'teach',
    humiTip: {
      en: 'Tell AI the exact shape you want—like a 3-column table or quick checklist!',
      zh: '告诉 AI 你要表格还是打卡清单，长文章一秒变清楚！'
    },
    title: {
      en: 'Turn Long Text Into Clear Notes',
      zh: '把长文变成清晰笔记'
    },
    subtitle: {
      en: 'Turn messy paragraphs into simple tables, checklists & next steps',
      zh: '把杂乱长段落整理成表格、清单和下一步安排'
    },
    teachIntro: {
      en: {
        card1: {
          title: 'Why "Summarize this" still feels messy',
          explain: 'If you just say "Summarize this", AI usually gives you another long block of text. Telling it the exact [[format|shape]] you want makes everything easy to scan in seconds.',
          beforeLabel: 'Before · Still Hard to Read',
          beforeText: '"Summarize these meeting notes." -> Gives 3 dense paragraphs where dates and tasks get buried.',
          afterLabel: 'After · Ready to Use',
          afterText: '"Make a 3-column table: Task | Person | Due Date. Mark missing names as [Needs Check]."'
        },
        liveSwitches: {
          basePrompt: 'Summarize these meeting notes.',
          baseReply: 'The team met to discuss the upcoming launch and talked about posters, budget, and who might handle flyers next week...',
          switches: [
            { id: 's1', label: '+ Pick a Table Shape', promptAdd: 'Organize as a table: Task | Person | Due Date.', replyResult: '| Task | Person | Due Date | -> Flyers | Maya | Friday | Posters | Alex | Monday...' },
            { id: 's2', label: '+ Highlight Risks', promptAdd: 'Bold any deadlines within 48 hours.', replyResult: '| Task | Person | Due Date | -> **Flyers (Urgent)** | Maya | **Tomorrow** | Posters | Alex | Monday...' },
            { id: 's3', label: '+ Block Guessing', promptAdd: 'If a name or date is missing, write [Needs Check].', replyResult: 'Summary: 2 tasks confirmed. Table: **Flyers** | Maya | **Tomorrow**; Budget | [Needs Check] | Monday.' }
          ]
        },
        card2: {
          title: 'The 3-Part Clean Notes Recipe',
          explain: 'Before pasting long notes, articles, or reviews, give AI these 3 simple rules:',
          recipe: [
            'Pick the exact shape you want (bullet checklist, short summary, or table columns).',
            'Tell it what to highlight (dates, prices, warnings, or deadlines).',
            'Tell it NOT to guess missing facts—mark unclear parts "[Needs Check]".'
          ]
        }
      },
      zh: {
        card1: {
          title: '为什么只说“总结一下”还是看不进去？',
          explain: '只说“总结一下”，AI 往往会给你吐出另一大段文字。提前告诉它你要的[[format|排版形状]]，几秒钟就能看清重点。',
          beforeLabel: '改进前 · 依然费眼',
          beforeText: '“总结这份会议记录。” -> 给出一整段流水账，谁负责啥、什么时候交全埋在字里。',
          afterLabel: '改进后 · 一目了然',
          afterText: '“整理成三列表格：任务 | 负责人 | 截止日期。没写负责人的标为【待确认】。”'
        },
        liveSwitches: {
          basePrompt: '总结这份会议记录。',
          baseReply: '团队在会议中讨论了活动海报、预算安排以及下周发传单的相关事宜……',
          switches: [
            { id: 's1', label: '+ 选表格形状', promptAdd: '整理成表格：任务 | 负责人 | 截止日期。', replyResult: '| 任务 | 负责人 | 截止日期 | -> 传单 | 小雅 | 周五 | 海报 | 小明 | 下周一...' },
            { id: 's2', label: '+ 标粗紧急项', promptAdd: '把 48 小时内到期的任务加粗。', replyResult: '| **传单（加急）** | 小雅 | **明天** | 海报 | 小明 | 下周一...' },
            { id: 's3', label: '+ 禁止瞎猜', promptAdd: '没写负责人或日期的写【待确认】。', replyResult: '核心结论：已定两项任务。表格：**传单** | 小雅 | **明天**；预算核对 | 【待确认】 | 下周一。' }
          ]
        },
        card2: {
          title: '整理清晰笔记的 3 个小秘诀',
          explain: '贴入长笔记、大纲或评论前，加上这 3 条小要求：',
          recipe: [
            '选好你要的形状（打卡清单、两句话总结，或指定列名的表格）。',
            '指明最该标粗的重点（如日期、价格、注意事项）。',
            '规定遇到原文没写的信息不要瞎编，统一标为“【待确认】”。'
          ]
        }
      }
    },
    nodes: {
      n1: {
        id: 'u2-n1',
        type: 'spot_flaw',
        xp: 15,
        title: { en: 'Spot the Messy Summary', zh: '找出低效总结的毛病' },
        personaCopy: {
          student: {
            question: {
              en: 'You pasted a 12-page chapter and typed "Summarize this." Why is the result hard to study from?',
              zh: '你贴入一篇 12 页的课本章节，只输入了“总结一下”。为什么 AI 给出的结果很难用来复习？'
            }
          },
          worker: {
            question: {
              en: 'You pasted a chaotic 40-minute meeting transcript and typed "Summarize this." Why did the team still miss their deadlines?',
              zh: '你贴入一份混乱的 40 分钟会议逐字稿，只输入了“总结一下”。为什么大家看完还是不知道各自要干嘛？'
            }
          },
          curious: {
            question: {
              en: 'You pasted 15 long hotel reviews and typed "Summarize these." Why is it still hard to pick a hotel?',
              zh: '你贴入 15 条长长的酒店评价，只写了“帮我总结”。为什么看完还是纠结选哪家？'
            }
          }
        },
        options: {
          en: [
            { id: 'a', text: 'It has no Output Format or focus—you get another wall of text instead of structured takeaways.', correct: true },
            { id: 'b', text: 'AI always deletes the most important dates and prices.', correct: false },
            { id: 'c', text: 'You need to translate the text into Python code first.', correct: false }
          ],
          zh: [
            { id: 'a', text: '没有指定“输出格式”和关注重点——AI 只会给你吐出另一大段文字，而不是清晰的要点。', correct: true },
            { id: 'b', text: 'AI 总结时一定会把重要日期和价格全部删掉。', correct: false },
            { id: 'c', text: '必须先把文本转成代码才能总结。', correct: false }
          ]
        },
        explanation: {
          en: 'Never ask for a generic summary! Specify an [[format|Output Format]] like "3 key takeaways + a table of dates" or "Action Items with Owner & Deadline".',
          zh: '别只说“总结一下”！一定要指定[[format|输出格式]]，例如“3条核心结论 + 日期表格”或“按负责人和截止时间整理行动清单”。'
        },
        upgradeStep: {
          en: {
            weakPrompt: 'Summarize these messy group meeting notes.',
            weakReply: 'The group talked for a long time about slides, snacks, rehearsal times, and budget questions, and people shared many thoughts...',
            chips: [
              {
                id: 'c1',
                label: '+ Pick a 3-Column Table',
                addText: 'Turn this into a table with columns: Task | Person | Due Date.',
                replyBoost: 'Task | Person | Due Date\n• Finish slides | Maya | Thursday\n• Book room | [Unknown] | Friday'
              },
              {
                id: 'c2',
                label: '+ Flag Missing Details [Needs Check]',
                addText: 'Bold urgent deadlines and mark any missing person or date as [Needs Check].',
                replyBoost: '1-Line Recap: Slide deck & room booking are top priorities.\n\nTask | Person | Due Date\n• Finish slides | Maya | **Tomorrow (Thu)**\n• Book room | **[Needs Check]** | Friday'
              }
            ]
          },
          zh: {
            weakPrompt: '总结这份杂乱的小组会议记录。',
            weakReply: '大家在会上讨论了做PPT、买零食、排练时间和经费报销等很多事情，每个人都发表了不少看法……',
            chips: [
              {
                id: 'c1',
                label: '+ 指定三列表格形状',
                addText: '请整理成三列表格：任务 | 负责人 | 截止时间。',
                replyBoost: '任务 | 负责人 | 截止时间\n• 完成演示PPT | 小雅 | 周四\n• 预约教室 | 未知 | 周五'
              },
              {
                id: 'c2',
                label: '+ 缺失项标【待确认】并加粗急事',
                addText: '把 48 小时内的急事加粗，没写明负责人的统一标为【待确认】。',
                replyBoost: '一句话结论：当务之急是敲定 PPT 与场地。\n\n任务 | 负责人 | 截止时间\n• 完成演示PPT | 小雅 | **明天（周四）**\n• 预约教室 | **【待确认】** | 周五'
              }
            ]
          }
        }
      },
      n2: {
        id: 'u2-n2',
        type: 'prompt_blocks',
        xp: 20,
        title: { en: 'Shape a Clean Output Format', zh: '用积木定制清晰输出格式' },
        personaCopy: {
          student: {
            instruction: {
              en: 'Build a [[prompt|prompt]] that turns messy lecture notes into a 60-second review sheet:',
              zh: '拼出一条[[prompt|提示词]]，把凌乱课堂笔记变成 60 秒考前速览表：'
            },
            blocks: {
              en: [
                { id: 'b1', text: 'I am reviewing these biology lecture notes for tomorrow’s quiz.' },
                { id: 'b2', text: 'Organize them into 2 sections: (1) 5 Key Terms in plain words' },
                { id: 'b3', text: 'and (2) a 3-column table: Concept | Why It Matters | Quick Example.' },
                { id: 'b4', text: 'Bold any dates or numbers so I can scan fast.' },
                { id: 'd1', text: 'Write a 6-paragraph essay without headings.', distractor: true }
              ],
              zh: [
                { id: 'b1', text: '我正在复习这份生物课笔记，准备明天的随堂小测。' },
                { id: 'b2', text: '请整理成两部分：（1）用大白话解释 5 个核心概念' },
                { id: 'b3', text: '（2）一个三列表格：概念 | 为什么重要 | 生活例子。' },
                { id: 'b4', text: '把所有数字和关键日期加粗，方便我快速扫读。' },
                { id: 'd1', text: '写成六段不带任何标题的连续长文章。', distractor: true }
              ]
            },
            answerOrder: ['b1', 'b2', 'b3', 'b4']
          },
          worker: {
            instruction: {
              en: 'Build a [[prompt|prompt]] that extracts clear ownership from messy meeting notes:',
              zh: '拼出一条[[prompt|提示词]]，从混乱会议记录中精准提取分工：'
            },
            blocks: {
              en: [
                { id: 'b1', text: 'Turn these raw product meeting notes into a team recap.' },
                { id: 'b2', text: 'Format as: (1) 2-sentence Decision Summary' },
                { id: 'b3', text: 'and (2) an Action Table with Task | Owner | Deadline.' },
                { id: 'b4', text: 'If an owner or date is missing, mark it "[Needs Confirmation]".' },
                { id: 'd1', text: 'Ignore who owns each task and write one long paragraph.', distractor: true }
              ],
              zh: [
                { id: 'b1', text: '请把这份原始产品会议记录整理成团队同步纪要。' },
                { id: 'b2', text: '按以下格式输出：（1）两句话总结最终拍板的决定' },
                { id: 'b3', text: '（2）行动项表格：任务 | 负责人 | 截止日期。' },
                { id: 'b4', text: '如果记录里没写负责人或日期，请标注“[待确认]”。' },
                { id: 'd1', text: '忽略具体负责人，合并成一大段总结。', distractor: true }
              ]
            },
            answerOrder: ['b1', 'b2', 'b3', 'b4']
          },
          curious: {
            instruction: {
              en: 'Build a [[prompt|prompt]] that turns messy travel reviews into a decision table:',
              zh: '拼出一条[[prompt|提示词]]，把一堆旅行评价整理成好对比的决策表：'
            },
            blocks: {
              en: [
                { id: 'b1', text: 'I am picking a weekend hotel in Suzhou for my parents.' },
                { id: 'b2', text: 'Read these reviews and make a simple comparison table:' },
                { id: 'b3', text: 'Top 3 Loved Things | Top 3 Complaints | Best For Who.' },
                { id: 'b4', text: 'Highlight any mention of noise, stairs, or subway distance.' },
                { id: 'd1', text: 'Rewrite every single review word for word.', distractor: true }
              ],
              zh: [
                { id: 'b1', text: '我想给父母挑一家苏州周末度假的酒店。' },
                { id: 'b2', text: '请读取这些评论并做成简洁对比表：' },
                { id: 'b3', text: '三大好评亮点 | 三大高频槽点 | 最适合哪类人。' },
                { id: 'b4', text: '重点标出任何关于隔音噪音、楼梯或离地铁距离的评价。' },
                { id: 'd1', text: '把每条评论一字不差地重抄一遍。', distractor: true }
              ]
            },
            answerOrder: ['b1', 'b2', 'b3', 'b4']
          }
        },
        explanation: {
          en: 'Asking for exact columns and marking missing items ("[Needs Confirmation]") stops the AI from guessing AND saves you 15 minutes of reading.',
          zh: '明确列名并要求把缺失信息标为“[待确认]”，既防止 AI 乱猜，又能帮你省下十几分钟的阅读整理时间。'
        }
      },
      n3: {
        id: 'u2-n3',
        type: 'boss_challenge',
        xp: 40,
        title: { en: 'Practice: Tame a Long Messy Text', zh: '实战：一分钟整理杂乱信息' },
        personaCopy: {
          student: {
            brief: {
              en: 'Write a [[prompt|prompt]] that asks AI to turn a long 10-page syllabus or group chat into a clean weekly study checklist with exact columns or sections.',
              zh: '写一条[[prompt|提示词]]，让 AI 把冗长的课程大纲或小组群聊变成一张清晰的“本周学习打卡清单”，包含指定栏目或表格。'
            },
            starters: {
              en: [
                'I am a student organizing a messy syllabus...',
                'Output a table with Week | Topic | Assignment | Due Date...',
                'Flag anything missing as [Check with TA]...'
              ],
              zh: [
                '我是一名学生，正在整理一份混乱的课程大纲...',
                '请用表格输出：周次 | 主题 | 作业任务 | 截止日期...',
                '如果某项日期没写清楚，请标注为【需找助教确认】...'
              ]
            },
            hint: {
              en: 'Define the exact [[format|Output Format]] (table or bullet checklist), exact columns, and what to highlight.',
              zh: '提示：给出明确的[[format|输出格式]]（表格或清单）、具体列名以及需要高亮的重点。'
            },
            proPrompt: {
              en: 'Act as an organized study planner. Turn the course syllabus below into: (1) a 3-sentence "What Matters Most for Grades" summary, and (2) a clean table with columns: Date | Exam or Assignment | Weight % | Action Needed. Bold anything worth 20%+ of my grade and mark unclear dates as "[Verify]".',
              zh: '请扮演一位严谨的学习规划师，把下面这份课程大纲整理为：（1）3句话总结“哪些部分最影响期末成绩”；（2）一张清晰表格，包含列：日期 | 考试或作业 | 分数占比 | 我要做的准备。把占比超过 20% 的任务加粗，不确定的日期标为“[待核实]”。'
            },
            proWhy: {
              en: 'Combines [[role|Role]], a concrete table schema, priority highlighting (20%+), and a rule against guessing missing dates.',
              zh: '结合了[[role|角色]]、明确表格列、重点筛选条件（20%以上）以及防乱猜规则。'
            }
          },
          worker: {
            brief: {
              en: 'Write a [[prompt|prompt]] asking AI to turn a messy 15-message client email thread into a clean executive brief with Decisions, Risks, and an Action Table.',
              zh: '写一条[[prompt|提示词]]，让 AI 把 15 封来回扯皮的客户邮件整理成高管一分钟能看懂的简报，包含：已定事项、风险点与行动表格。'
            },
            starters: {
              en: [
                'Turn this long client email thread into an executive brief...',
                'Use 3 sections: Decisions, Open Questions, Action Table...',
                'Keep each bullet under 15 words...'
              ],
              zh: [
                '请把这串冗长的客户往来邮件整理成高管简报...',
                '严格分三部分：已拍板事项、待决风险点、行动表格（任务/负责人/时间）...',
                '每条要点不超过 15 个字，绝不遗漏金额和日期...'
              ]
            },
            hint: {
              en: 'Specify sections, table columns, and a word limit per bullet so your manager can scan it in 30 seconds.',
              zh: '提示：指定三大板块、表格字段以及每条字数限制，让老板 30 秒就能扫完。'
            },
            proPrompt: {
              en: 'Act as a sharp chief of staff. Condense this email thread into a 30-second brief with 3 sections: (1) Key Decisions Made (max 3 bullets), (2) Unresolved Risks or Blockers, and (3) Action Table: Task | Owner | Deadline. Keep every bullet under 15 words and list unclear owners as "[Unassigned]".',
              zh: '请扮演一位干练的幕僚长，把这串邮件浓缩成 30 秒能读完的简报，分三部分：（1）已达成决定（最多 3 条）；（2）未解决的风险或卡点；（3）行动表：任务 | 负责人 | 截止日期。每条不超过 15 字，没指明负责人的标为“[待认领]”。'
            },
            proWhy: {
              en: 'Enforces scan-speed with max bullet counts, column headers, and explicit handling of missing owners.',
              zh: '通过限制条数、规定表格字段以及标注缺失负责人，让汇报一秒看懂。'
            }
          },
          curious: {
            brief: {
              en: 'Write a [[prompt|prompt]] asking AI to turn a messy list of 10 weekend attractions and restaurant ideas into a clean 2-day itinerary table.',
              zh: '写一条[[prompt|提示词]]，让 AI 把你收藏的 10 个零散景点和餐厅整理成一份清晰的“两天一夜行程表”。'
            },
            starters: {
              en: [
                'Organize my 10 saved spots into a relaxed 2-day Suzhou plan...',
                'Format as a table: Time | Place | Why Visit | Travel Tip...',
                'Group nearby places together so we do not backtrack...'
              ],
              zh: [
                '帮我把这 10 个收藏的苏州好去处排成轻松的两天一夜计划...',
                '按表格输出：时间段 | 地点 | 亮点 | 交通或避坑提示...',
                '把顺路的景点排在同一天，不要来回折腾...'
              ]
            },
            hint: {
              en: 'Include your pace ("relaxed, not rushed"), a table layout, and one practical constraint like "group nearby areas".',
              zh: '提示：告诉 AI 你的节奏（如“轻松不赶场”）、表格列名以及“按区域顺路排序”等约束条件。'
            },
            proPrompt: {
              en: 'Act as a thoughtful local travel planner. Organize my list of spots into a relaxed 2-day itinerary for two friends who hate waking up early. Output a table with columns: Day & Time | Spot | Food Nearby | Walking/Metro Tip. Group places by neighborhood so we never cross town twice.',
              zh: '请扮演一位贴心的本地旅行规划师，把我的收藏清单排成一份轻松的两天行程（适合不喜欢早起的两位朋友）。用表格输出：天数与时段 | 景点 | 附近美食 | 步行或地铁贴士。按片区顺路分组，避免跨城来回跑。'
            },
            proWhy: {
              en: 'Tells the AI your travel style ("hate waking up early") and requests a scannable 4-column table.',
              zh: '点明了旅行偏好（不早起、不折腾），并用四列表格把交通和美食全打包好了。'
            }
          }
        },
        criteria: {
          en: ['Clear Shape (Table / List)', 'Exact Columns or Highlights', 'Rule for Missing Info'],
          zh: ['明确的排版形状', '指定列名或重点', '缺失信息标注规则']
        }
      }
    }
  },
  {
    id: 'u3',
    number: 3,
    color: 'emerald',
    humiMood: 'thinking',
    humiTip: {
      en: 'Ask AI for the downsides too—don’t let it just say "Great idea!"',
      zh: '别让 AI 只顾着夸你，记得问它“有哪些缺点或风险”！'
    },
    title: {
      en: 'Get Better Ideas & Decisions',
      zh: '帮你想出好点子与做决定'
    },
    subtitle: {
      en: 'Ask for honest pros, cons & real-life limits so AI helps you think clearly',
      zh: '让 AI 客观列出优缺点与现实限制，帮你做出不后悔的决定'
    },
    teachIntro: {
      en: {
        card1: {
          title: 'Watch out for the "Yes-Man" habit',
          explain: 'When you ask "Isn’t this a great idea?", AI tends to cheer you on instead of warning you. Asking for downsides gives you honest, useful advice.',
          beforeLabel: 'Before · Cheerleader Mode',
          beforeText: '"Should I buy this expensive coffee machine?" -> "Yes! You deserve fresh lattes every morning!"',
          afterLabel: 'After · Honest Advisor',
          afterText: '"Give 3 reasons I might regret buying this machine in 6 months, plus a cheaper test option."'
        },
        liveSwitches: {
          basePrompt: 'Should I buy this ¥3,000 espresso machine?',
          baseReply: 'Yes! Making café-quality espresso at home is a wonderful daily ritual you will truly love!',
          switches: [
            { id: 's1', label: '+ Add My Limits', promptAdd: 'I have a tiny kitchen counter and rush out at 8 AM.', replyResult: 'It is a great machine, though it does take up counter space and takes ~10 minutes to warm up and clean.' },
            { id: 's2', label: '+ Ask for Downsides', promptAdd: 'Give 3 honest reasons I might regret buying it.', replyResult: '3 Risks: (1) Daily cleaning takes 10 mins when rushed, (2) Beans & grinder add ¥800+, (3) Counter gets crowded.' },
            { id: 's3', label: '+ Compare Cheaper Test', promptAdd: 'Suggest 1 cheaper way to test the habit for 2 weeks.', replyResult: 'Honest view: 3 risks listed above vs. ¥150 Moka pot 2-week test first—if you still make coffee daily, upgrade later!' }
          ]
        },
        card2: {
          title: 'The 3-Part Smart Decision Recipe',
          explain: 'Whenever you brainstorm ideas or weigh a big choice, ask AI for these 3 things:',
          recipe: [
            'Share your real limits (time, space, or money budget).',
            'Ask for at least 3 different choices (safe, balanced, and bold).',
            'Ask for 1 honest downside or risk for every single option.'
          ]
        }
      },
      zh: {
        card1: {
          title: '小心 AI 的“只会夸你”毛病',
          explain: '当你问“我这个想法是不是很棒？”时，AI 往往只顾着附和。主动让它挑毛病，才能帮你避坑。',
          beforeLabel: '改进前 · 一味捧场',
          beforeText: '“我该买这台昂贵的咖啡机吗？” -> “太棒了！每天喝现磨咖啡能提升幸福感！”',
          afterLabel: '改进后 · 冷静参谋',
          afterText: '“给我 3 个半年后我可能会后悔买它的理由，再给一个低成本试错方案。”'
        },
        liveSwitches: {
          basePrompt: '我该买这台 3000 元的家用咖啡机吗？',
          baseReply: '非常值得！每天早上在家喝现磨拿铁能极大提升生活幸福感！',
          switches: [
            { id: 's1', label: '+ 加上我的限制', promptAdd: '我厨房台面很小，早上八点赶着出门。', replyResult: '机器很棒，不过确实比较占地方，每天开机清洗大概需要 10 分钟。' },
            { id: 's2', label: '+ 专门让它挑刺', promptAdd: '给我 3 个半年后我可能会后悔买的真实理由。', replyResult: '3个劝退点：(1) 早八赶时间洗机器很烦；(2) 还要配磨豆机多花 800 元；(3) 占掉半张台面。' },
            { id: 's3', label: '+ 加低成本试错', promptAdd: '再给一个两周低成本测试习惯的办法。', replyResult: '冷静建议：先花 100 元买摩卡壶试喝两周早咖啡，如果真能坚持不嫌麻烦，再买大机器也不迟！' }
          ]
        },
        card2: {
          title: '做聪明决定的 3 个小秘诀',
          explain: '找灵感或二选一纠结时，顺手让 AI 做这 3 件事：',
          recipe: [
            '说出你的真实限制（比如时间、预算或桌面大小）。',
            '让它提供 3 种不同档次的选项（稳妥、折中、大胆）。',
            '强制要求每个选项后面必须写上 1 个最真实的缺点或风险。'
          ]
        }
      }
    },
    nodes: {
      n1: {
        id: 'u3-n1',
        type: 'spot_flaw',
        xp: 15,
        title: { en: 'Spot the Yes-Man Trap', zh: '警惕“只会夸你的老好人”陷阱' },
        personaCopy: {
          student: {
            question: {
              en: 'You asked AI: "Is my hackathon idea amazing?" and it replied "Yes! Truly groundbreaking!" Why is that risky?',
              zh: '你问 AI：“我这个黑客松点子是不是很棒？”AI 回答：“太有创意了，极具颠覆性！”为什么这很危险？'
            }
          },
          worker: {
            question: {
              en: 'You asked AI: "Isn’t this pricing plan the best choice?" and it enthusiastically agreed. What [[bias|AI bias]] trap did you fall into?',
              zh: '你问 AI：“这个定价方案是不是最完美的？”AI 立刻热烈附和。你掉进了哪种[[bias|模型偏见]]陷阱？'
            }
          },
          curious: {
            question: {
              en: 'You asked AI: "Should I buy this expensive espresso machine?" and it gave 5 reasons to treat yourself. Why is this bad decision advice?',
              zh: '你问 AI：“我是不是该买这台昂贵的咖啡机？”AI 立刻给你找了 5 个犒劳自己的理由。为什么这样帮不了你做决定？'
            }
          }
        },
        options: {
          en: [
            { id: 'a', text: 'Leading questions trigger AI flattery bias—ask for counter-arguments and tradeoffs instead.', correct: true },
            { id: 'b', text: 'AI always prefers expensive options by default.', correct: false },
            { id: 'c', text: 'You should ask the exact same question 5 times in new chats.', correct: false }
          ],
          zh: [
            { id: 'a', text: '诱导性提问会触发 AI“顺着你夸”的偏见——应该主动要求它给出反对理由和利弊权衡。', correct: true },
            { id: 'b', text: 'AI 默认永远偏向选择最贵的那一项。', correct: false },
            { id: 'c', text: '只需要新开 5 个窗口重复问同一句话就行。', correct: false }
          ]
        },
        explanation: {
          en: 'Leading questions push AI into cheerleader mode ([[bias|sycophancy bias]]). Ask for "the 3 strongest reasons this could fail" to get honest clarity.',
          zh: '带有倾向的问法会让 AI 变成“拉拉队长”（[[bias|迎合偏见]]）。主动追问“这个想法最可能失败的 3 个原因”才能得到真话。'
        },
        upgradeStep: {
          en: {
            weakPrompt: 'Isn’t my idea for a campus food-delivery drone club amazing?',
            weakReply: 'Yes! That is a truly revolutionary idea that every student on campus will love immediately!',
            chips: [
              {
                id: 'c1',
                label: '+ Ask for 3 Honest Risks',
                addText: 'Skip the flattery—give me the 3 biggest real-world reasons this could fail on campus.',
                replyBoost: 'Honest Risks: (1) Campus no-fly safety rules, (2) High battery/repair cost, (3) Bad weather delays.'
              },
              {
                id: 'c2',
                label: '+ Add Low-Cost Alternative',
                addText: 'Suggest 1 simpler ¥100 version we could actually launch this week.',
                replyBoost: '3 Real Risks: No-fly rules, repair cost, rain.\nSmart Pivot: Start a "Dorm Floor Group-Order Walkers" club for ¥0 this week to test demand first!'
              }
            ]
          },
          zh: {
            weakPrompt: '我想搞个校园无人机送外卖社团，是不是超酷超完美？',
            weakReply: '太惊艳了！这绝对是颠覆性的天才创意，全校同学都会立刻爱上它！',
            chips: [
              {
                id: 'c1',
                label: '+ 别夸我，列 3 个真实难点',
                addText: '先别客套夸奖，客观指出这个想法在校园落地的 3 个最大现实阻碍。',
                replyBoost: '真实风险：(1) 学校禁飞与安全审批极严；(2) 炸机维修经费高；(3) 刮风下雨无法配送。'
              },
              {
                id: 'c2',
                label: '+ 给一个百元内可落地替代方案',
                addText: '再给 1 个本周花 100 元以内就能先试水的轻量替代点子。',
                replyBoost: '3大阻碍：禁飞规定、维修贵、怕下雨。\n聪明替代：先零成本发起“同栋宿舍顺路拼单互助群”，一周就能验证大家真不真需要！'
              }
            ]
          }
        }
      },
      n2: {
        id: 'u3-n2',
        type: 'prompt_blocks',
        xp: 20,
        title: { en: 'Build a Balanced Decision Prompt', zh: '拼出客观立体的决策提示词' },
        personaCopy: {
          student: {
            instruction: {
              en: 'Assemble a [[prompt|prompt]] to stress-test your team’s project idea before judges see it:',
              zh: '拼出一条[[prompt|提示词]]，让 AI 在评委提问前先帮你挑刺：'
            },
            blocks: {
              en: [
                { id: 'b1', text: 'Act as a skeptical but helpful hackathon judge.' },
                { id: 'b2', text: 'Review our project idea below without sugarcoating.' },
                { id: 'b3', text: 'List the 3 biggest weak spots and 2 fixes we can build in 24 hours.' },
                { id: 'b4', text: 'End with 2 tough Q&A questions judges might ask us.' },
                { id: 'd1', text: 'Only list reasons why we will win first place.', distractor: true }
              ],
              zh: [
                { id: 'b1', text: '请扮演一位挑剔但真诚的黑客松评委。' },
                { id: 'b2', text: '不要客套夸奖，直接审视我们的项目构想。' },
                { id: 'b3', text: '列出 3 个最大薄弱点，以及 2 个 24 小时内就能补救的改进方案。' },
                { id: 'b4', text: '最后附带 2 个评委现场最可能追问的尖锐问题。' },
                { id: 'd1', text: '只列举为什么我们肯定能拿第一名。', distractor: true }
              ]
            },
            answerOrder: ['b1', 'b2', 'b3', 'b4']
          },
          worker: {
            instruction: {
              en: 'Assemble a [[prompt|prompt]] to compare two career or project options objectively:',
              zh: '拼出一条[[prompt|提示词]]，客观对比两个工作方案或职业选择：'
            },
            blocks: {
              en: [
                { id: 'b1', text: 'Help me compare Option A (stay in current role) vs. Option B (join small startup).' },
                { id: 'b2', text: 'Evaluate both across Salary Stability, Skill Growth, and Stress.' },
                { id: 'b3', text: 'Show the hidden downside of whichever option sounds shinier.' },
                { id: 'b4', text: 'Ask me 3 questions to help me decide based on my real priorities.' },
                { id: 'd1', text: 'Pick one at random and tell me I must take it.', distractor: true }
              ],
              zh: [
                { id: 'b1', text: '帮我客观对比选项 A（留在大厂稳定岗）和选项 B（加入初创团队）。' },
                { id: 'b2', text: '从收入稳定性、成长速度、工作压力三个维度评估。' },
                { id: 'b3', text: '重点指出那个“听起来更光鲜”的选项背后隐藏的代价。' },
                { id: 'b4', text: '最后反问我 3 个问题，帮我看清自己真正的优先级。' },
                { id: 'd1', text: '随便替我选一个，然后命令我必须去。', distractor: true }
              ]
            },
            answerOrder: ['b1', 'b2', 'b3', 'b4']
          },
          curious: {
            instruction: {
              en: 'Assemble a [[prompt|prompt]] to decide calmly on a big everyday purchase:',
              zh: '拼出一条[[prompt|提示词]]，在大额消费前帮自己冷静评估：'
            },
            blocks: {
              en: [
                { id: 'b1', text: 'I am thinking about spending ¥3,000 on an espresso machine.' },
                { id: 'b2', text: 'Play devil’s advocate: give 3 reasons I might regret it in 6 months.' },
                { id: 'b3', text: 'Compare cost-per-cup against buying cafe coffee 3 times a week.' },
                { id: 'b4', text: 'Suggest 1 cheaper middle-ground test before buying.' },
                { id: 'd1', text: 'Convince me to buy it right now with hype.', distractor: true }
              ],
              zh: [
                { id: 'b1', text: '我在犹豫要不要花 3000 元买一台家用咖啡机。' },
                { id: 'b2', text: '请担任反方辩手：给我 3 个半年后我可能会后悔的理由。' },
                { id: 'b3', text: '算一笔账，对比家用成本和每周去咖啡店买 3 次的花费。' },
                { id: 'b4', text: '再给一个折中、低成本的试错替代方案。' },
                { id: 'd1', text: '用各种营销话术鼓励我现在就下单。', distractor: true }
              ]
            },
            answerOrder: ['b1', 'b2', 'b3', 'b4']
          }
        },
        explanation: {
          en: 'Asking AI to play "skeptical critic" or "devil’s advocate" flips [[bias|bias]] into real insight—and helps you spot blind spots before spending time or money.',
          zh: '让 AI 扮演“挑刺评委”或“反方辩手”，能把[[bias|迎合偏见]]变成真正有价值的洞察，帮你提前避坑。'
        }
      },
      n3: {
        id: 'u3-n3',
        type: 'boss_challenge',
        xp: 40,
        title: { en: 'Practice: Explore Ideas & Tradeoffs', zh: '实战：多视角头脑风暴' },
        personaCopy: {
          student: {
            brief: {
              en: 'Write a [[prompt|prompt]] asking AI to generate 5 creative presentation/project ideas—with 1 constraint (e.g., budget or time) and a 1-line downside for each idea.',
              zh: '写一条[[prompt|提示词]]，让 AI 为你的课堂展示或社团活动想出 5 个创意点子，并加上一个现实限制条件以及每个点子的潜在缺点。'
            },
            starters: {
              en: [
                'Generate 5 fresh ideas for a campus Earth Day event...',
                'Constraint: zero budget, takes under 1 hour to set up...',
                'Include 1 realistic downside for each idea...'
              ],
              zh: [
                '为校园环保日活动想出 5 个不落俗套的创意...',
                '限制条件：零预算、一小时内能布置完成...',
                '每个点子后面必须附带 1 句最真实的执行难点...'
              ]
            },
            hint: {
              en: 'Ask for diverse angles (e.g., bold vs. safe), add a real budget/time constraint, and require 1 downside per idea.',
              zh: '提示：要求多种风格（如稳妥型 vs 大胆型）、给出时间和预算约束，并强制每个方案写出 1 个缺点。'
            },
            proPrompt: {
              en: 'Act as a creative student event designer. Brainstorm 5 distinct ideas for a campus sustainability pop-up booth with a ¥100 budget and 2-hour prep time. Mix 2 safe ideas and 3 surprising ones. Format as: Idea | Why Students Stop By | Biggest Risk.',
              zh: '请扮演一位有创意的校园活动策划师，为一个环保快闪摊位脑暴 5 个不同方向的点子（预算不超过 100 元，准备时间 2 小时）。包含 2 个稳妥方案和 3 个出奇制胜的方案。按格式输出：创意点子 | 为什么同学会驻足 | 最大执行风险。'
            },
            proWhy: {
              en: 'Asking for "2 safe + 3 surprising" plus a budget cap prevents boring repeats while keeping ideas practical.',
              zh: '“2个稳妥 + 3个惊喜”的配比加上预算上限，既保证脑洞大开又不会脱离实际。'
            }
          },
          worker: {
            brief: {
              en: 'Write a [[prompt|prompt]] asking AI to help you make a tough work decision or brainstorm team solutions—requiring 3 distinct options, pros/cons, and counter-arguments.',
              zh: '写一条[[prompt|提示词]]，让 AI 帮你做一项工作决策或流程改进脑暴：要求给出 3 个不同方案、优缺点对比以及反对视角。'
            },
            starters: {
              en: [
                'Help us decide how to onboard new interns faster...',
                'Give 3 distinct approaches (Low-effort, Balanced, Bold)...',
                'Include risks and who might push back on each...'
              ],
              zh: [
                '帮我们讨论如何让新实习生更快上手业务...',
                '提供 3 种不同力度的方案（轻量、均衡、大改）...',
                '列出每种方案的风险以及谁可能会反对...'
              ]
            },
            hint: {
              en: 'Ask for tiered options (low/medium/high effort), tradeoffs, and potential objections from teammates.',
              zh: '提示：要求按投入大小分层给方案，并写出利弊权衡和团队里可能出现的反对意见。'
            },
            proPrompt: {
              en: 'Act as a pragmatic operations advisor. Our 6-person team keeps missing handoffs between design and sales. Propose 3 solutions: (1) Quick Fix today, (2) Balanced 2-week process, (3) Automated long-term fix. For each, list Setup Time, Main Benefit, and Why the Team Might Resist It.',
              zh: '请扮演一位务实的运营顾问。我们 6 人小团队在设计和销售交接时经常漏单。请给出 3 套方案：（1）今天就能落地的急救办法；（2）两周可建的均衡流程；（3）长期自动化方案。每套写明：搭建耗时、核心收益、团队可能抵触的原因。'
            },
            proWhy: {
              en: 'Tiered effort levels + "Why the team might resist" forces realistic, decision-ready thinking.',
              zh: '按投入分层 + “为什么团队会抵触”让方案直接具备落地讨论的价值。'
            }
          },
          curious: {
            brief: {
              en: 'Write a [[prompt|prompt]] asking AI to help you pick between two weekend plans or hobbies—forcing an honest pros/cons comparison and a 1-week trial idea.',
              zh: '写一条[[prompt|提示词]]，让 AI 帮你纠结选一项新爱好或周末计划：要求客观对比优缺点，并设计一个低成本的一周试水方案。'
            },
            starters: {
              en: [
                'Compare learning watercolor painting vs. digital sketching...',
                'I have 3 hours a week and a small desk...',
                'Include downsides and a ¥50 starter test for whichever fits best...'
              ],
              zh: [
                '帮我对比学水彩画和学 iPad 简笔画哪一个更适合我...',
                '我每周只有 3 小时空闲，桌面空间很小...',
                '列出各自劝退点，并为更合适的那项设计一个 50 元试水计划...'
              ]
            },
            hint: {
              en: 'Share your real constraints (time, space, budget) and ask for honest downsides plus a small low-risk trial.',
              zh: '提示：告诉 AI 你的时间、空间和预算限制，让它坦诚列出劝退点和一个低风险试错办法。'
            },
            proPrompt: {
              en: 'I want a relaxing creative hobby with 3 hours a week, a small apartment table, and a ¥150 starter budget. Compare Watercolor Painting vs. Urban Sketching honestly: list Enjoyment, Cleanup Hassle, and Reasons Beginners Quit. Recommend one and design a 7-day low-cost trial.',
              zh: '我想培养一个解压的创意爱好，每周有 3 小时，桌面不大，起步预算 150 元。请客观对比“水彩画”和“城市速写”：从成就感、收拾麻烦程度、新手半途而废的原因三方面打分。推荐更适合我的一个，并设计一份 7 天低成本体验计划。'
            },
            proWhy: {
              en: 'Including "Reasons Beginners Quit" and "Cleanup Hassle" gives real-world judgment instead of generic hype.',
              zh: '专门问“新手为什么会放弃”和“收拾有多麻烦”，让 AI 给出的建议非常接地气。'
            }
          }
        },
        criteria: {
          en: ['Show Downsides Too', 'Real Limits (Budget / Time)', 'Clear Side-by-Side Choices'],
          zh: ['包含缺点或风险', '结合预算或时间限制', '清晰的多方案对比']
        }
      }
    }
  },
  {
    id: 'u4',
    number: 4,
    color: 'sky',
    humiMood: 'happy',
    humiTip: {
      en: 'Ask for an everyday story + 1 tiny quiz question so new ideas actually stick!',
      zh: '让 AI 用生活故事打比方，再出 1 道小题考考你，记得最牢！'
    },
    title: {
      en: 'Learn Anything Faster',
      zh: '让 AI 当你的耐心私教'
    },
    subtitle: {
      en: 'Use everyday stories, simple words & 1-question checkups so things truly click',
      zh: '用生活类比、大白话和互动小测验真正学透新知识'
    },
    teachIntro: {
      en: {
        card1: {
          title: 'Don’t just copy—learn in 2 minutes',
          explain: 'Asking "Explain this" or "Do my homework" gives you textbook walls you forget fast. Asking for a simple story and one practice question makes it click.',
          beforeLabel: 'Before · Textbook Wall',
          beforeText: '"Explain inflation." -> Sends a dense 300-word economics definition full of hard terms.',
          afterLabel: 'After · Patient Tutor',
          afterText: '"Explain inflation using a milk-tea shop story in 4 lines, then ask me 1 quick quiz question!"'
        },
        liveSwitches: {
          basePrompt: 'Explain inflation.',
          baseReply: 'Inflation is a sustained increase in the general price level of goods and services in an economy measured by CPI...',
          switches: [
            { id: 's1', label: '+ Match My Level', promptAdd: 'Explain like I am totally new to finance.', replyResult: 'Inflation simply means the same ¥20 buys a little less each year as everyday prices creep up.' },
            { id: 's2', label: '+ Use an Everyday Story', promptAdd: 'Use a 3-line story about buying milk tea.', replyResult: 'Last year ¥20 bought a large milk tea + topping. This year the same ¥20 only covers a plain medium cup—that is inflation!' },
            { id: 's3', label: '+ Quiz Me 1 Question', promptAdd: 'Ask me 1 quick check question and wait for my reply.', replyResult: 'Last year ¥20 bought large milk tea; today it buys medium. Quick check: if your allowance stays ¥20, can you buy more or less? (Your turn!)' }
          ]
        },
        card2: {
          title: 'The 3-Part Personal Tutor Recipe',
          explain: 'Turn any AI into a kind, patient teacher with these 3 simple habits:',
          recipe: [
            'Tell it your starting level ("Explain like I am totally new to this").',
            'Ask for an everyday story or analogy (cooking, shopping, or sports).',
            'Ask for 1 practice question at a time—and tell it to wait for your reply!'
          ]
        }
      },
      zh: {
        card1: {
          title: '别只拿 AI 抄答案，2 分钟也能真学会',
          explain: '直接问“解释一下”往往会收到一整页像教科书一样的长段落；换成让它讲生活故事再出一道小题，一下就听懂了。',
          beforeLabel: '改进前 · 像背教材',
          beforeText: '“解释通货膨胀。” -> 丢来 300 字满是经济学名词的枯燥定义。',
          afterLabel: '改进后 · 像好老师',
          afterText: '“用买奶茶涨价的 4 句话小故事讲清通货膨胀，然后出 1 道小题考考我！”'
        },
        liveSwitches: {
          basePrompt: '解释通货膨胀。',
          baseReply: '通货膨胀是指货币供给大于货币实际需求，导致消费物价指数（CPI）持续普遍上涨的经济现象……',
          switches: [
            { id: 's1', label: '+ 匹配我的基础', promptAdd: '用零金融基础朋友能听懂的大白话讲。', replyResult: '通货膨胀其实就是：同样一张 20 块钱，今年能买到的东西比去年少了一点点。' },
            { id: 's2', label: '+ 加生活小故事', promptAdd: '用买奶茶的 3 句话小故事打比方。', replyResult: '去年 20 块能买一大杯加满料的奶茶，今年同样的 20 块只够买中杯纯茶，这就是钱变“薄”了。' },
            { id: 's3', label: '+ 出 1 道小题', promptAdd: '结尾出一道选择题考我，等我回答再公布答案。', replyResult: '去年 20 块买大杯，今年买中杯。小考题：如果零花钱还是 20 块，购买力变强还是变弱了？（等你回答！）' }
          ]
        },
        card2: {
          title: '把 AI 变成好私教的 3 个小秘诀',
          explain: '想快速学懂任何新知识，只要用这 3 招：',
          recipe: [
            '说明你当前的起点（比如“把我当完全零基础的朋友”）。',
            '要求用生活故事打比方（做饭、逛超市、打球都可以）。',
            '让它每次只出 1 道小练习题，并且先别给答案、等你回答！'
          ]
        }
      }
    },
    nodes: {
      n1: {
        id: 'u4-n1',
        type: 'spot_flaw',
        xp: 15,
        title: { en: 'Spot Passive Copying vs. Learning', zh: '分辨“抄答案”与“真学会”' },
        personaCopy: {
          student: {
            question: {
              en: 'A student types "Solve all 10 calculus homework questions for me" before tomorrow’s closed-book exam. Why does this backfire?',
              zh: '一名同学在闭卷考前对 AI 说：“帮我把这 10 道微积分作业全写出来。”为什么这反而会害了他？'
            }
          },
          worker: {
            question: {
              en: 'You asked AI "Explain blockchain architecture" and got a dense Wikipedia wall of jargon you still don’t understand. What was missing?',
              zh: '你让 AI“解释区块链架构”，结果收到一整页满是专业名词的百科全书。到底缺了什么？'
            }
          },
          curious: {
            question: {
              en: 'You want to learn basic photography and typed "Teach me everything about cameras." You felt overwhelmed in 10 seconds. Why?',
              zh: '你想学基础摄影，输入了“把相机的知识全教给我”，结果 10 秒就看晕了。问题出在哪？'
            }
          }
        },
        options: {
          en: [
            { id: 'a', text: 'It dumps everything at once instead of matching your level, using stories, and asking 1 question at a time.', correct: true },
            { id: 'b', text: 'AI can only teach topics invented after 2020.', correct: false },
            { id: 'c', text: 'You should ask for a 10,000-word textbook chapter instead.', correct: false }
          ],
          zh: [
            { id: 'a', text: '没有设定你的基础水平和生活类比，也没让 AI 用“一步一问”的小问题带着你学。', correct: true },
            { id: 'b', text: 'AI 只能教 2020 年以后出现的新知识。', correct: false },
            { id: 'c', text: '应该让它一次性吐出一万字的教材章节。', correct: false }
          ]
        },
        explanation: {
          en: 'Great learners tell AI their exact level ([[system-role|Audience]]), ask for an everyday story, and use [[socratic|step-by-step questions]]: one small question at a time!',
          zh: '高手会告诉 AI 自己的[[system-role|基础水平]]，让它用生活故事打比方，并开启[[socratic|一步一问私教法]]：每次只练一个小问题！'
        },
        upgradeStep: {
          en: {
            weakPrompt: 'Explain how computer memory (RAM vs. Storage) works.',
            weakReply: 'Volatile random-access semiconductor memory stores active instruction threads whereas non-volatile NAND flash...',
            chips: [
              {
                id: 'c1',
                label: '+ Everyday Desk Analogy',
                addText: 'Explain like I am totally new to tech using a study-desk vs. backpack analogy in 3 lines.',
                replyBoost: 'RAM is like your desk space—bigger desk lets you spread out more books at once. Storage is your backpack—it holds everything overnight!'
              },
              {
                id: 'c2',
                label: '+ Ask 1 Quiz Question & Wait',
                addText: 'Finish with 1 quick check question and wait for my answer before explaining.',
                replyBoost: 'RAM = your desk (fast, clears when you sleep). Storage = your backpack (keeps files safe). Quick check: if opening 30 browser tabs slows your laptop, is your desk or backpack full? (Your turn!)'
              }
            ]
          },
          zh: {
            weakPrompt: '解释电脑内存（RAM）和硬盘存储的区别。',
            weakReply: '易失性随机存取半导体存储器用于暂存活跃指令线程，而非易失性闪存介质负责持久化数据……',
            chips: [
              {
                id: 'c1',
                label: '+ 用书桌和书包打比方',
                addText: '把我当数码小白，用“书桌桌面 vs 书包”的比方在 3 句话内讲明白。',
                replyBoost: '内存（RAM）就像你的书桌桌面，桌面越大能同时摊开的书越多；硬盘就像书包，关灯睡觉后东西还稳稳装在里面！'
              },
              {
                id: 'c2',
                label: '+ 出一道小题等我回答',
                addText: '结尾只出 1 道小问题考考我，先别公布答案。',
                replyBoost: '内存 = 书桌（随用随拿），硬盘 = 书包（长期保存）。小考题：同时开 30 个网页变卡，是“书桌”满了还是“书包”满了？（等你回答！）'
              }
            ]
          }
        }
      },
      n2: {
        id: 'u4-n2',
        type: 'prompt_blocks',
        xp: 20,
        title: { en: 'Build Your Personal AI Tutor', zh: '拼出专属 AI 互动私教' },
        personaCopy: {
          student: {
            instruction: {
              en: 'Assemble a [[socratic|step-by-step tutor]] [[prompt|message]] to master tough concepts:',
              zh: '拼出一条[[socratic|一步一问私教]][[prompt|指令]]，真正搞懂难点概念：'
            },
            blocks: {
              en: [
                { id: 'b1', text: 'Act as a patient physics tutor for a visual learner.' },
                { id: 'b2', text: 'Explain Ohm’s Law in 3 simple sentences using a water-pipe analogy.' },
                { id: 'b3', text: 'Then ask me 1 practice question and WAIT for my reply before giving hints.' },
                { id: 'b4', text: 'Never show the final answer unless I get stuck twice.' },
                { id: 'd1', text: 'Just give me the final answer sheet so I can copy it.', distractor: true }
              ],
              zh: [
                { id: 'b1', text: '请扮演一位耐心的物理私教，学生偏爱画面感讲解。' },
                { id: 'b2', text: '先用“水管水流”的类比，用 3 句大白话讲清欧姆定律。' },
                { id: 'b3', text: '然后只出一道小练习题，等我回答后再点评，不要一口气讲完。' },
                { id: 'b4', text: '除非我连续答错两次，否则先别直接公布最终答案。' },
                { id: 'd1', text: '直接把整套答案发给我抄就行。', distractor: true }
              ]
            },
            answerOrder: ['b1', 'b2', 'b3', 'b4']
          },
          worker: {
            instruction: {
              en: 'Assemble a [[prompt|prompt]] to learn a new work tool (like Excel Pivot Tables) fast:',
              zh: '拼出一条[[prompt|提示词]]，快速学会一个职场新技能（如数据透视表）：'
            },
            blocks: {
              en: [
                { id: 'b1', text: 'I work in HR and know basic spreadsheets, not formulas.' },
                { id: 'b2', text: 'Teach me Pivot Tables in 4 short steps using a real salary-sheet example.' },
                { id: 'b3', text: 'Avoid tech jargon—explain every button click in plain English.' },
                { id: 'b4', text: 'Quiz me with 1 mini scenario at the end to verify I got it.' },
                { id: 'd1', text: 'Send me the 80-page official software manual.', distractor: true }
              ],
              zh: [
                { id: 'b1', text: '我是人事专员，会用基础表格但没学过复杂函数。' },
                { id: 'b2', text: '用工资表做例子，分 4 个短步骤教我学会数据透视表。' },
                { id: 'b3', text: '不用晦涩术语，直接用大白话写清楚点哪个菜单。' },
                { id: 'b4', text: '最后给我出一个小测验题，确认我真的理解了。' },
                { id: 'd1', text: '把 80 页的官方技术手册全文贴给我。', distractor: true }
              ]
            },
            answerOrder: ['b1', 'b2', 'b3', 'b4']
          },
          curious: {
            instruction: {
              en: 'Assemble a [[prompt|prompt]] to understand complex news (like inflation) simply:',
              zh: '拼出一条[[prompt|提示词]]，零压力听懂复杂社会新闻（如通货膨胀）：'
            },
            blocks: {
              en: [
                { id: 'b1', text: 'Explain how central bank interest rates affect everyday groceries.' },
                { id: 'b2', text: 'Imagine I am a curious friend with zero finance background.' },
                { id: 'b3', text: 'Use a simple bakery or coffee-shop story under 120 words.' },
                { id: 'b4', text: 'Finish with 1 quick true-or-false check so I remember it.' },
                { id: 'd1', text: 'Write an academic economics paper with equations.', distractor: true }
              ],
              zh: [
                { id: 'b1', text: '请讲清楚央行利率变化是怎么影响我们日常买菜物价的。' },
                { id: 'b2', text: '把我当成一个完全不懂金融、但好奇心很强的朋友。' },
                { id: 'b3', text: '用面包店或咖啡馆的小故事在 120 字内讲明白。' },
                { id: 'b4', text: '最后出一道简单的判断题帮我巩固记忆。' },
                { id: 'd1', text: '写成带宏观经济学公式的学术论文。', distractor: true }
              ]
            },
            answerOrder: ['b1', 'b2', 'b3', 'b4']
          }
        },
        explanation: {
          en: 'Combining a relatable analogy + "wait for my reply" turns any AI chat into an active, memorable private tutor.',
          zh: '“生活故事类比 + 出一道题等我作答”能把任何对话 AI 瞬间变成让人记得住的互动私教。'
        }
      },
      n3: {
        id: 'u4-n3',
        type: 'boss_challenge',
        xp: 40,
        title: { en: 'Practice: Design a 3-Minute Lesson', zh: '实战：定制 3 分钟互动微课' },
        personaCopy: {
          student: {
            brief: {
              en: 'Write a [[prompt|prompt]] asking AI to teach you a tricky class topic using a plain analogy, zero unexplained jargon, and an interactive quiz question.',
              zh: '写一条[[prompt|提示词]]，让 AI 用生活类比、零晦涩术语和一道互动小测验，教会你一个难懂的课堂知识点。'
            },
            starters: {
              en: [
                'Teach me how machine learning works like I am 12...',
                'Use a cooking or sports analogy...',
                'End with 1 question and wait for my answer...'
              ],
              zh: [
                '请像给初中生讲课一样教我什么是“复利”或“机器学习”...',
                '用一个做饭或打球的日常例子来打比方...',
                '结尾只出一道选择题并等我回复再揭晓...'
              ]
            },
            hint: {
              en: 'Include your level, ask for a concrete analogy, ban unexplained jargon, and ask for 1 interactive check question.',
              zh: '提示：说明你的基础、指定生活类比、禁用晦涩黑话，并要求结尾留 1 道互动小问题。'
            },
            proPrompt: {
              en: 'Act as a lively tutor. Teach me what "compound interest" means as if I am a first-year art student who dislikes math. Use a 4-sentence story about planting apple trees, avoid finance jargon, and end with 1 quick multiple-choice question—wait for my answer before explaining.',
              zh: '请扮演一位幽默的私教，把我当成讨厌数学的艺术系大一新生，用 4 句话关于“种苹果树”的小故事讲懂什么是“复利”。全程不要堆砌金融术语，最后出一道简单的选择题——先别给答案，等我回答再点评。'
            },
            proWhy: {
              en: 'Defines the learner clearly, forces a sticky story analogy, and keeps learning active with a pause-and-quiz rule.',
              zh: '精准刻画了学习者画像，强制使用有画面感的小故事，并用“先不给答案”把被动阅读变成主动思考。'
            }
          },
          worker: {
            brief: {
              en: 'Write a [[prompt|prompt]] asking AI to coach you through a new workplace concept or language skill in 3 bite-sized steps with a realistic roleplay check.',
              zh: '写一条[[prompt|提示词]]，让 AI 分 3 个短步骤教会你一项新职场技能或外语表达，并在最后做一轮真实情景对练。'
            },
            starters: {
              en: [
                'Teach me how to negotiate a project deadline calmly...',
                'Break it into 3 short steps with 1 exact script...',
                'Then roleplay as my client so I can practice...'
              ],
              zh: [
                '教我如何在不伤和气的情况下和客户协商延期...',
                '拆成 3 个小步骤，每步给一句可直接套用的话术...',
                '讲完后扮演我的客户，和我模拟一轮真实对话...'
              ]
            },
            hint: {
              en: 'Combine 3 short steps + real word-for-word example scripts ([[few-shot|Examples]]) + a 1-turn roleplay practice.',
              zh: '提示：拆成 3 步 + 要一句直接能说的示范话术 + 加上“你扮演对方和我对练”的要求。'
            },
            proPrompt: {
              en: 'Act as a practical communication coach. Teach me a 3-step framework for pushing back on unrealistic work deadlines without sounding defensive. Give 1 realistic word-for-word sentence per step. Then play my busy manager and say something pushy so I can practice replying.',
              zh: '请扮演一位实战型职场沟通教练，教我“礼貌拒绝不合理加急需求”的 3 步框架，每步给出 1 句真实好用的原话示例。讲完后，立刻扮演我那位着急的老板向我提一个加急需求，等我回复来练手。'
            },
            proWhy: {
              en: 'Blends clear framework + concrete scripts + instant simulation so you practice instead of just reading.',
              zh: '框架 + 原话示例 + 角色对练，看完当场就能练会。'
            }
          },
          curious: {
            brief: {
              en: 'Write a [[prompt|prompt]] asking AI to explain any everyday mystery (like how noise-canceling headphones or solar panels work) in plain words + a fun quiz.',
              zh: '写一条[[prompt|提示词]]，让 AI 用大白话和一个有趣的小测验，给你讲懂一个生活中的科技原理（比如降噪耳机或太阳能板）。'
            },
            starters: {
              en: [
                'Explain how noise-canceling headphones work in plain English...',
                'Use an everyday sound analogy under 120 words...',
                'End with 1 fun quiz question...'
              ],
              zh: [
                '用大白话讲讲“降噪耳机”是怎么把噪音变没的...',
                '用生活中的例子打比方，控制在 120 字以内...',
                '最后出一道有趣的小题考考我...'
              ]
            },
            hint: {
              en: 'Ask for plain everyday words, a physical analogy (like waves or echoes), a short length cap, and 1 quiz question.',
              zh: '提示：要求零专业术语、用生活中的画面打比方、限制字数，并留一道小测验。'
            },
            proPrompt: {
              en: 'Explain how noise-canceling headphones silence airplane noise for someone with zero physics background. Use a simple analogy about two ocean waves canceling out, keep it under 110 words, and finish with 1 fun true-or-false check question (do not reveal the answer yet).',
              zh: '请向完全不懂物理的普通人解释，降噪耳机是怎么把飞机轰鸣声消掉的。用“两道海浪迎面撞在一起变平”的类比来说明，字数在 110 字以内，结尾出一道有趣的判断题（先别公布答案）。'
            },
            proWhy: {
              en: 'Visual analogy + tight word budget + withheld quiz answer creates an effortless 60-second lesson.',
              zh: '画面感类比 + 严格篇幅控制 + 留悬念的判断题，一分钟就能听懂并记住。'
            }
          }
        },
        criteria: {
          en: ['Fits Your Level', 'Simple Everyday Story', 'Interactive Quiz Step'],
          zh: ['符合当前基础', '有生活故事或比方', '包含互动小测验']
        }
      }
    }
  },
  {
    id: 'u5',
    number: 5,
    color: 'amber',
    humiMood: 'celebrate',
    humiTip: {
      en: 'Never share passwords or real IDs, and always double-check key facts!',
      zh: '绝不输入密码或身份证号，重要数字和链接一定要亲手核对！'
    },
    title: {
      en: 'Double-Check & Stay Safe',
      zh: '核对真假与保护隐私'
    },
    subtitle: {
      en: 'Spot made-up AI guesses, check real facts & keep your personal info private',
      zh: '识破 AI 瞎编、学会核对关键事实并保护个人隐私'
    },
    teachIntro: {
      en: {
        card1: {
          title: 'Two safety rules everyone should know',
          explain: 'First, AI sounds super confident even when it makes up fake quotes, dates, or links. Second, public AI chats are like postcards—never paste private IDs or passwords.',
          beforeLabel: 'Before · Risky Habit',
          beforeText: 'Pasting your real name, ID number, and trusting AI’s fake book page numbers without checking.',
          afterLabel: 'After · Smart & Safe',
          afterText: 'Replacing names with [Person A], banning guesses ("say Needs Check"), and checking official sites.'
        },
        liveSwitches: {
          basePrompt: 'Check John Lee ID 3205 lease for hidden traps.',
          baseReply: 'Sure! Based on general leases, John Lee probably pays a ¥200 cleaning fee...',
          switches: [
            { id: 's1', label: '+ Hide Private Info', promptAdd: 'I swapped real names & IDs to [TENANT] first.', replyResult: 'Great—checking [TENANT] lease safely without exposing personal IDs...' },
            { id: 's2', label: '+ Ban Guessing', promptAdd: 'Only use facts in my text; mark missing items [Needs Check].', replyResult: 'Clause 4 mentions a deposit rule; cleaning fee is [Needs Check] (not written in your text).' },
            { id: 's3', label: '+ Add Human Check List', promptAdd: 'End with 2 points a human advisor should verify.', replyResult: 'Safe Report: No private IDs shared. Cleaning fee: [Needs Check]. Verify with landlord/advisor: (1) Deposit refund date, (2) Repair split.' }
          ]
        },
        card2: {
          title: 'The 3-Part Safe AI Checklist',
          explain: 'Before using AI on contracts, school papers, health, or money, follow these 3 habits:',
          recipe: [
            'Hide private details first—swap real names, phone numbers, and IDs for [Client A].',
            'Tell AI: "Do not guess! If you are unsure, write [Needs Check]."',
            'Verify important numbers, prices, and links on the real official website or with a pro.'
          ]
        }
      },
      zh: {
        card1: {
          title: '每个人都该知道的两条安全底线',
          explain: '第一，AI 就算在瞎编假引用、假网址，语气也依然非常镇定；第二，公共聊天框就像明信片，绝不能往里贴身份证号或密码。',
          beforeLabel: '改进前 · 危险习惯',
          beforeText: '把真实姓名电话原封不动贴进去，还不核对 AI 给的假书名和假营业时间。',
          afterLabel: '改进后 · 安心稳妥',
          afterText: '先把真名换成【客户A】，要求“不确定的标待核实”，并去官网亲自查一遍。'
        },
        liveSwitches: {
          basePrompt: '帮我查张三身份证3205xxx的租房合同风险。',
          baseReply: '好的，一般租房合同里张三通常需要付 200 元保洁费……',
          switches: [
            { id: 's1', label: '+ 先隐藏隐私', promptAdd: '我已把真名和身份证号替换为【租客】。', replyResult: '很好，已安全接收脱敏后的【租客】合同，正在排查条款……' },
            { id: 's2', label: '+ 禁止瞎猜', promptAdd: '只看原文，没写明的一律标【待核实】。', replyResult: '第四条写了押金条款；保洁费原文未提及，标为【待核实】。' },
            { id: 's3', label: '+ 加人工核对表', promptAdd: '结尾列 2 条必须找房东或专业人士确认的事。', replyResult: '安全排查完成：未泄露隐私。缺失项已标【待核实】。签字前请核对：(1) 退押金天数；(2) 家电维修谁出钱。' }
          ]
        },
        card2: {
          title: '安全用 AI 的 3 条黄金习惯',
          explain: '用 AI 看合同、写论文或查重要信息前，记住这 3 步：',
          recipe: [
            '先脱敏再粘贴：把真实姓名、手机号、证件号换成【甲方】或【学生】。',
            '明确说“不准瞎猜，拿不准的直接写【待核实】”。',
            '关键金额、药名、法规和官网链接，一定要自己再去官方渠道核对一遍。'
          ]
        }
      }
    },
    nodes: {
      n1: {
        id: 'u5-n1',
        type: 'spot_flaw',
        xp: 15,
        title: { en: 'Spot the Dangerous AI Mistake', zh: '揪出危险的 AI 翻车瞬间' },
        personaCopy: {
          student: {
            question: {
              en: 'You pasted AI-generated book citations (with page numbers!) straight into your paper without checking. Why is this a classic [[hallucination|hallucination]] risk?',
              zh: '你把 AI 生成的带页码学术引用直接贴进了期末论文里，完全没核对。为什么这是最典型的[[hallucination|AI 幻觉]]翻车？'
            }
          },
          worker: {
            question: {
              en: 'An employee pasted a client’s full name, phone number, and real bank account into a public AI chat to draft an invoice. What rule did they break?',
              zh: '一位员工把客户的真实姓名、手机号和银行卡号直接粘贴进公共 AI 对话框里帮忙写账单。他违反了哪条核心原则？'
            }
          },
          curious: {
            question: {
              en: 'You asked AI for exact museum opening hours and ticket prices for today and didn’t check the official site. Why could you show up to locked doors?',
              zh: '你问 AI 某博物馆今天的开放时间和票价，没看官网就直接出发了。为什么可能会吃闭门羹？'
            }
          }
        },
        options: {
          en: [
            { id: 'a', text: 'AI predicts plausible text—it can invent fake citations/live facts AND public chats must never receive private data.', correct: true },
            { id: 'b', text: 'AI always checks every university library and museum door lock live.', correct: false },
            { id: 'c', text: 'Adding "please be 100% honest" makes hallucinations impossible.', correct: false }
          ],
          zh: [
            { id: 'a', text: 'AI 本质是在预测“看起来像真的”文字——它可能编造假引用和过时票价，同时公共对话框绝不能输入真实隐私。', correct: true },
            { id: 'b', text: 'AI 每天会自动联网核对每家博物馆和图书馆的最新消息。', correct: false },
            { id: 'c', text: '只要加上一句“请绝对诚实”，AI 就永远不会编造内容。', correct: false }
          ]
        },
        explanation: {
          en: 'Never trust AI blindly on citations, live schedules, medical/legal facts ([[fact-check|Fact-Check]] them!), and always mask names/IDs first ([[privacy|Data Privacy]]).',
          zh: '引用文献、实时营业时间、医疗法律条文务必亲自[[fact-check|事实核查]]；贴入材料前先把姓名证件号脱敏（[[privacy|数据隐私]]）！'
        },
        upgradeStep: {
          en: {
            weakPrompt: 'Check Mei Lin (Phone 138-0011-2233) apartment lease and quote exact housing laws.',
            weakReply: 'For Mei Lin (138-0011-2233), Article 94.7 of the City Lease Code guarantees zero penalty...',
            chips: [
              {
                id: 'c1',
                label: '+ Hide Name & Phone First',
                addText: 'I replaced real names and phone numbers with [TENANT] for privacy.',
                replyBoost: 'Reviewing [TENANT] lease draft safely with zero personal data exposed...'
              },
              {
                id: 'c2',
                label: '+ Ban Guessing Law Numbers',
                addText: 'Only review clauses written in my text; do not invent law numbers and mark unsure items [Verify Officially].',
                replyBoost: 'Safe Lease Check for [TENANT]: Clause 3 has an unclear deposit rule. Exact local housing law: [Verify Officially on gov portal before signing].'
              }
            ]
          },
          zh: {
            weakPrompt: '帮林梅（电话13800112233）看这份租房合同，并引用具体法条编号。',
            weakReply: '针对林梅（13800112233），根据《租务条例》第 94.7 款（注：AI 可能瞎编条文号），退租完全免责……',
            chips: [
              {
                id: 'c1',
                label: '+ 先隐去真名和手机号',
                addText: '我已把真实姓名和电话替换为【租客】以保护隐私。',
                replyBoost: '已在不暴露个人隐私的前提下，安全审阅【租客】合同条款……'
              },
              {
                id: 'c2',
                label: '+ 禁止编造法条并标【待核实】',
                addText: '仅根据我贴出的合同原文排查风险，不要瞎编法条号，需查证处标为【去官网核实】。',
                replyBoost: '【租客】安全排查：第 3 条押金退还条件较含糊；涉及具体法规处已标为【签字前去住建官网核实】，未编造任何条文！'
              }
            ]
          }
        }
      },
      n2: {
        id: 'u5-n2',
        type: 'prompt_blocks',
        xp: 20,
        title: { en: 'Build a Fact-Check & Privacy Prompt', zh: '拼出安全脱敏与核查提示词' },
        personaCopy: {
          student: {
            instruction: {
              en: 'Assemble a [[prompt|prompt]] that forces AI to separate verified facts from guesses:',
              zh: '拼出一条[[prompt|提示词]]，逼着 AI 把“确定的事实”和“猜测”分开标出：'
            },
            blocks: {
              en: [
                { id: 'b1', text: 'Summarize the key causes of the 1929 market crash for my history notes.' },
                { id: 'b2', text: 'If you are unsure of any date or statistic, say "Needs Verification" instead of guessing.' },
                { id: 'b3', text: 'Do not invent book titles, quotes, or URLs.' },
                { id: 'b4', text: 'List 2 primary sources I should double-check myself.' },
                { id: 'd1', text: 'Make up exact page numbers so my bibliography looks full.', distractor: true }
              ],
              zh: [
                { id: 'b1', text: '帮我梳理 1929 年经济危机的主要成因，用于历史课笔记。' },
                { id: 'b2', text: '任何不确定的年份或统计数据，请直接写“待核实”，绝不许瞎猜。' },
                { id: 'b3', text: '严禁编造书名、名人引语或网页链接。' },
                { id: 'b4', text: '最后列出 2 个我应该亲自去查证的权威参考方向。' },
                { id: 'd1', text: '随便编几个带页码的书目让参考文献看起来很长。', distractor: true }
              ]
            },
            answerOrder: ['b1', 'b2', 'b3', 'b4']
          },
          worker: {
            instruction: {
              en: 'Assemble a privacy-safe [[prompt|prompt]] to review a real contract or complaint:',
              zh: '拼出一条注重[[privacy|隐私安全]]的[[prompt|提示词]]，安全审阅合同或客诉：'
            },
            blocks: {
              en: [
                { id: 'b1', text: 'I replaced all real names, IDs, and prices with [CLIENT_A] and [AMOUNT].' },
                { id: 'b2', text: 'Review this anonymized apartment or vendor contract for hidden traps.' },
                { id: 'b3', text: 'Flag high-risk clauses in a table and note what is standard vs. unusual.' },
                { id: 'b4', text: 'Add a reminder of 2 clauses a human lawyer or manager should double-check.' },
                { id: 'd1', text: 'Ask me to paste everyone’s passport and bank numbers first.', distractor: true }
              ],
              zh: [
                { id: 'b1', text: '我已把真实姓名、身份证号和金额全部替换成【客户A】和【金额】。' },
                { id: 'b2', text: '请帮我审阅这份脱敏后的合同草稿，排查隐藏风险条款。' },
                { id: 'b3', text: '用表格标出高风险条款，并区分哪些是常见惯例、哪些不寻常。' },
                { id: 'b4', text: '最后提醒我哪 2 条关键约定需要交由人工法务或主管复核。' },
                { id: 'd1', text: '先让我把大家的护照号和银行账号原封不动贴进来。', distractor: true }
              ]
            },
            answerOrder: ['b1', 'b2', 'b3', 'b4']
          },
          curious: {
            instruction: {
              en: 'Assemble a [[prompt|prompt]] to verify suspicious messages or health/travel claims safely:',
              zh: '拼出一条[[prompt|提示词]]，安全核查可疑短信或健康/旅行传言：'
            },
            blocks: {
              en: [
                { id: 'b1', text: 'I removed my phone number and home address from this suspicious SMS.' },
                { id: 'b2', text: 'Check whether this message uses common scam or urgency tricks.' },
                { id: 'b3', text: 'Explain the red flags in calm, simple language for my parents.' },
                { id: 'b4', text: 'Tell me the safest official way to verify it directly (e.g., official app).' },
                { id: 'd1', text: 'Click every unknown link in the text for me right now.', distractor: true }
              ],
              zh: [
                { id: 'b1', text: '我已把这条可疑短信里的手机号和家庭住址全部删掉。' },
                { id: 'b2', text: '请帮我分析这条消息是否使用了常见的诈骗话术或制造恐慌套路。' },
                { id: 'b3', text: '用温和简单的话总结出可疑红旗点，方便我转给父母看。' },
                { id: 'b4', text: '告诉我最稳妥的官方核实渠道（比如去官方 App 或拨打官方客服）。' },
                { id: 'd1', text: '替我直接点开短信里的所有陌生链接看看。', distractor: true }
              ]
            },
            answerOrder: ['b1', 'b2', 'b3', 'b4']
          }
        },
        explanation: {
          en: 'You just practiced two superpowers: anonymizing sensitive info with placeholders (`[CLIENT_A]`) and giving AI permission to say "Needs Verification"!',
          zh: '你刚掌握了两个安全神技：用占位符（如【客户A】）替掉敏感信息，以及明确允许 AI 回答“待核实”而不是硬编！'
        }
      },
      n3: {
        id: 'u5-n3',
        type: 'boss_challenge',
        xp: 50,
        title: { en: 'Practice: Stay Safe & Check Facts', zh: '实战：安全可靠地使用 AI' },
        personaCopy: {
          student: {
            brief: {
              en: 'Write a [[prompt|prompt]] asking AI to help you review a study topic or scholarship essay draft—explicitly blocking invented citations, masking private info, and adding a [[rubric|Self-Check Rubric]].',
              zh: '写一条[[prompt|提示词]]，让 AI 帮你检查学习总结或奖学金文书草稿：要求严禁编造引用、保护个人隐私信息，并附带一份自我核查标准。'
            },
            starters: {
              en: [
                'I anonymized my name and ID as [STUDENT]...',
                'Review my draft, do not invent any facts or citations...',
                'Mark uncertain claims [Needs Fact-Check] and run a 3-point self-check...'
              ],
              zh: [
                '我已把姓名和学号脱敏为【学生A】...',
                '请点评我的草稿，严禁编造任何数据或文献引用...',
                '不确定之处标为【待核查】，并附上 3 项自检清单...'
              ]
            },
            hint: {
              en: 'Include: (1) anonymized input note, (2) "do not invent quotes/stats; mark unsure items", (3) a human verification checklist.',
              zh: '提示：写明（1）已脱敏隐私、（2）严禁编造且标注不确定项、（3）请给出人工核查清单。'
            },
            proPrompt: {
              en: 'I removed my full name, student ID, and home address from this scholarship draft (replaced with [APPLICANT]). Act as a careful editor: give 3 concrete clarity improvements without rewriting my voice. Do not invent statistics or citations. End with a 3-item checklist of facts I should verify myself.',
              zh: '我已把这份奖学金申请草稿中的真实姓名、学号和住址全部脱敏为【申请人】。请扮演严谨的编辑：在不改变我个人口吻的前提下提出 3 条具体修改建议。严禁编造任何数据或引用；最后列出一份 3 项自查清单，提醒我自己需要核对哪些事实。'
            },
            proWhy: {
              en: 'Protects identity, preserves authentic student voice, blocks hallucinations, and hands final verification back to the human.',
              zh: '既保护隐私又保留个人真实语气，彻底堵住幻觉编造，并把最终核查权留在自己手里。'
            }
          },
          worker: {
            brief: {
              en: 'Write a [[prompt|prompt]] asking AI to help analyze a sensitive workplace document or customer case—masking private data, blocking guesses, and listing human verification steps.',
              zh: '写一条[[prompt|提示词]]，让 AI 协助分析一份敏感工作文档或客户案例：要求脱敏隐私、禁止猜测数据，并列出需要人工复核的清单。'
            },
            starters: {
              en: [
                'All client names, emails, and figures are masked as [A], [B]...',
                'Analyze risks only from the provided text—never guess missing numbers...',
                'End with 3 items for human legal/finance review...'
              ],
              zh: [
                '文中客户姓名、邮箱与真实金额已全部脱敏处理...',
                '请严格基于我给的文本分析风险，绝不猜测缺失数字...',
                '结尾列出 3 条必须由人工法务或财务复核的事项...'
              ]
            },
            hint: {
              en: 'State that data is masked, constrain AI to "only use facts in the text below", and ask for an uncertainty/verification list.',
              zh: '提示：申明已完成脱敏、要求“仅依据下文事实分析不许脑补”，并索要人工复核清单。'
            },
            proPrompt: {
              en: 'All real customer names, phone numbers, and contract values below are masked as [CLIENT] and [AMOUNT]. Act as a cautious operations reviewer: list the top 3 timeline or billing risks using ONLY facts inside my text. Mark any missing info "[Not Stated]" and end with 3 items for human manager sign-off.',
              zh: '下文所有真实客户名称、电话与金额已替换为【客户】和【金额】。请扮演审慎的运营风控专员：严格只依据文本内容列出前 3 个排期或账期风险。未写明的细节一律标注“[文中未提及]”，最后给出 3 项需主管人工拍板确认的清单。'
            },
            proWhy: {
              en: 'Grounding ("ONLY facts inside my text") + "[Not Stated]" + human sign-off is the gold standard for safe workplace AI.',
              zh: '“只依据文本事实” + “[文中未提及]” + 人工确认清单，是职场安全使用 AI 的最高准则。'
            }
          },
          curious: {
            brief: {
              en: 'Write a [[prompt|prompt]] asking AI about an important real-world decision (health, money, or travel)—making sure you don’t share private IDs and force AI to show what needs official verification.',
              zh: '写一条[[prompt|提示词]]，向 AI 咨询一个重要的生活问题（如理财、健康或出行）：确保不泄露个人隐私，并强制 AI 标出哪些信息必须去官方渠道核实。'
            },
            starters: {
              en: [
                'Without sharing private IDs, explain what questions to ask my doctor/bank...',
                'Do not give final medical/legal diagnosis; flag unsure facts...',
                'List 2 official sources I should verify with...'
              ],
              zh: [
                '在不透露任何个人证件信息的前提下，帮我准备去医院或银行咨询时要问的 5 个问题...',
                '不要下最终医疗或法律定论，标出需要核实的地方...',
                '告诉我应该去哪两个官方渠道核对最新规定...'
              ]
            },
            hint: {
              en: 'Use AI to prepare smarter questions and checklists—not to replace doctors, banks, or official sites—and ask where to verify.',
              zh: '提示：让 AI 帮你准备“该问专家什么问题”的清单，而不是替代医生或官方机构，并要求指明官方核对渠道。'
            },
            proPrompt: {
              en: 'I am preparing for a bank meeting about student loan options (no personal IDs shared here). Do not give formal financial advice or guess current rates. Instead, explain 4 key terms in plain words, list 5 smart questions I should ask the bank officer, and note which live rates I must check on the bank’s official site.',
              zh: '我准备去银行咨询助学/消费分期方案（此处不提供任何个人证件信息）。请不要给出正式投资建议或猜测当前利率，而是用大白话解释 4 个关键术语，帮我列出当面咨询银行经理的 5 个好问题，并提醒我哪些实时利率必须以银行官网为准。'
            },
            proWhy: {
              en: 'Uses AI safely as a preparation coach while explicitly forbidding rate guessing and pointing back to official verification.',
              zh: '把 AI 安全地当作“行前准备教练”，同时明确禁止瞎猜利率，回归官方渠道核实。'
            }
          }
        },
        criteria: {
          en: ['Hide Private Names & IDs', 'Stop Guessing Facts', 'Verify With Real Sources'],
          zh: ['隐藏真实隐私信息', '禁止瞎猜编造', '去真实渠道核对']
        }
      }
    }
  }
];

export const PLAYGROUND_STARTERS = [
  {
    id: 'pg1',
    title: { en: 'Write a warm, friendly message', zh: '写一条自然友好的消息' },
    goal: { en: 'Friendly, short human message under 70 words', zh: '写出 70 字以内、像真人的友好消息' },
    prompt: {
      en: 'I am a college student asking my mentor for 15 minutes of feedback on my resume. Write a warm 3-sentence message (under 65 words) mentioning I updated the project section. Sound natural—avoid stiff office words.',
      zh: '我是一名大学生，想请导师花 15 分钟帮我看看修改后的简历。帮我写一段温暖的 3 句话消息（65字以内），提到我刚更新了项目经历部分。口吻自然真诚，不要用空洞套话。'
    }
  },
  {
    id: 'pg2',
    title: { en: 'Turn messy notes into a simple list', zh: '把杂乱笔记变成清晰清单' },
    goal: { en: 'Easy-to-read table with missing info marked', zh: '带“待确认”标记的清晰表格' },
    prompt: {
      en: 'Help me organize these meeting notes into: (1) a 2-sentence summary of what we decided and (2) a simple table with Task | Person | Due Date. Mark any missing name as "[Needs Check]".',
      zh: '帮我把这段会议记录整理成：（1）两句话总结已定事项；（2）简单表格：任务 | 负责人 | 截止日期。如果没写明负责人，标为“[待确认]”。'
    }
  },
  {
    id: 'pg3',
    title: { en: 'Explain something hard in plain words', zh: '用大白话讲懂一个难概念' },
    goal: { en: 'Learn a tricky topic with an everyday story', zh: '用生活小故事轻松听懂难概念' },
    prompt: {
      en: 'Explain what "inflation" means as if I am a busy friend who hates hard finance words. Use a 4-sentence story about buying milk tea, then ask me 1 quick quiz question and wait for my answer.',
      zh: '把我当成一个讨厌复杂金融词的好朋友，用 4 句话关于“买奶茶涨价”的小故事讲清楚什么是“通货膨胀”，然后只出一道小题目考考我，等我回答再揭晓。'
    }
  },
  {
    id: 'pg4',
    title: { en: 'Check a tricky text safely', zh: '安全检查一份容易踩坑的文字' },
    goal: { en: 'Spot hidden risks without sharing private info', zh: '不泄露隐私的前提下排查风险' },
    prompt: {
      en: 'I replaced all real names and IDs with [TENANT] and [LANDLORD]. Check this rental lease for hidden fee traps. List the top 3 risks in a simple table and tell me 2 points I should double-check with a person.',
      zh: '我已把租房合同里的真实姓名和身份证号全部替换成【租客】和【房东】。请帮我排查隐形扣费陷阱，用简单表格列出前 3 个风险点，并提醒我哪 2 条约定需要找人再核对一下。'
    }
  }
];

export const DAILY_FIX_CHALLENGES = [
  {
    id: 'df1',
    tag: { en: 'Polite Tone Rescue', zh: '礼貌语气急救' },
    scenario: {
      en: 'Alex woke up sick and typed this directly into AI instead of asking AI for help:',
      zh: '小满早起生病了，没让 AI 帮忙写，而是直接把这句生硬原话塞给了 AI：'
    },
    badInput: {
      en: '"Hi professor, I am not feeling good today, I won’t come."',
      zh: '“老师好，我今天身体不舒服，我不去上课了。”'
    },
    badResult: {
      en: 'Sounds abrupt, skips which class you are in, and misses how you will catch up on work!',
      zh: '语气太随口生硬，没说清哪节课，也没交代怎么补笔记和交作业！'
    },
    options: {
      en: [
        { id: 'a', text: 'Ask AI: "I am in Bio 101 with a fever. Draft a polite 3-sentence sick-leave email offering to get notes from a classmate."', correct: true },
        { id: 'b', text: 'Add 5 exclamation marks: "I really won’t come today!!!!!"', correct: false },
        { id: 'c', text: 'Ask AI for a 600-word dramatic medical essay.', correct: false }
      ],
      zh: [
        { id: 'a', text: '改成给 AI 的指令：“我是生物课学生，今天发烧，请帮我写 3 句礼貌真诚的请假邮件，说明会找同学补笔记。”', correct: true },
        { id: 'b', text: '在原话后面连加五个感叹号：“今天真不去了！！！”', correct: false },
        { id: 'c', text: '让 AI 写一篇 600 字的古文长篇检讨书。', correct: false }
      ]
    },
    upgradedResult: {
      en: 'Hi Professor Lee — I am in your 2 PM Bio 101 class and woke up with a fever today, so I need to rest. I already asked a classmate for today’s notes and will turn in Friday’s work on time. Thank you for understanding!',
      zh: '老师您好，我是今天下午生物课的同学，早起突发发烧需要请假休息一天。课堂笔记我已拜托同学帮忙整理，本周作业也会按时提交，感谢老师理解！'
    },
    takeaway: {
      en: 'Tell AI what to draft for you + who you are + 3 warm sentences!',
      zh: '把生硬原话变成“请 AI 帮我写 + 身份 + 3句礼貌限制”，效果天差地别！'
    }
  },
  {
    id: 'df2',
    tag: { en: 'Messy Notes Tamer', zh: '杂乱记录秒清' },
    scenario: {
      en: 'Maya pasted 6 pages of chaotic group-project chat messages and only wrote:',
      zh: '小雅贴了 6 页乱七八糟的小组群聊记录，只敲了两个字：'
    },
    badInput: {
      en: '"Summarize."',
      zh: '“总结。”'
    },
    badResult: {
      en: 'AI replies with 4 long paragraphs—nobody can tell who owns what or when it is due!',
      zh: 'AI 又吐出四大段流水账——大家还是看不出谁负责什么、哪天截止！'
    },
    options: {
      en: [
        { id: 'a', text: 'Ask for a 3-column table (Task | Owner | Due Date) and mark missing names as [Needs Check].', correct: true },
        { id: 'b', text: 'Type "Summarize harder please" with no format.', correct: false },
        { id: 'c', text: 'Ask AI to guess random deadlines for everyone.', correct: false }
      ],
      zh: [
        { id: 'a', text: '要求输出三列表格（任务 | 负责人 | 截止日期），没写负责人的标为【待确认】。', correct: true },
        { id: 'b', text: '只再发一句“给我认真点总结”，不给任何格式。', correct: false },
        { id: 'c', text: '让 AI 随便替每个人编造一个截止时间。', correct: false }
      ]
    },
    upgradedResult: {
      en: 'Task | Owner | Due Date\n• Slide visuals | Maya | Thursday 6 PM\n• Demo script | [Needs Check] | Friday noon',
      zh: '任务 | 负责人 | 截止日期\n• 演示PPT排版 | 小雅 | 周四晚6点\n• 上台讲稿 | 【待确认】 | 周五中午'
    },
    takeaway: {
      en: 'Exact table columns + [Needs Check] turns chaos into a 10-second checklist!',
      zh: '指定表格列名 + 【待确认】规则，十秒钟理清一团乱麻！'
    }
  },
  {
    id: 'df3',
    tag: { en: 'Privacy Shield', zh: '隐私脱敏护盾' },
    scenario: {
      en: 'Sam wants AI to check a part-time job contract for unfair clauses, and starts typing:',
      zh: '阿哲想让 AI 帮看一份兼职合同有没有坑，正准备直接发：'
    },
    badInput: {
      en: '"Check contract for Sam Wu, ID 320588..., Bank Card 6222..., Phone 139..."',
      zh: '“帮吴哲（身份证320588...，银行卡6222...）看看这份合同有没有坑。”'
    },
    badResult: {
      en: 'Exposes private ID & bank numbers in a chat window AND risks made-up legal claims!',
      zh: '不仅把真实身份证和银行卡暴露在聊天框里，还容易收到瞎编的法条！'
    },
    options: {
      en: [
        { id: 'a', text: 'Swap private details to [WORKER], ask for unusual clauses in plain words, and list 2 questions to verify officially.', correct: true },
        { id: 'b', text: 'Upload a photo of your ID card too just to be thorough.', correct: false },
        { id: 'c', text: 'Sign immediately if AI says "Looks totally fine!"', correct: false }
      ],
      zh: [
        { id: 'a', text: '先把个人信息替换成【乙方】，让它用大白话标出异常条款，并列出 2 个需向专业人士核实的问题。', correct: true },
        { id: 'b', text: '干脆把身份证正反面照片也一起传上去。', correct: false },
        { id: 'c', text: '只要 AI 说“没问题”就闭眼直接签字。', correct: false }
      ]
    },
    upgradedResult: {
      en: 'Safe Check for [WORKER]: Zero IDs shared! Flagged 2 unusual overtime rules—verify these directly with HR before signing.',
      zh: '【乙方】安全排查完成：零隐私泄露！标出 2 条不寻常的违约金与加班条款，签字前请务必当面核实。'
    },
    takeaway: {
      en: 'Always mask names/IDs as [PERSON] first, and verify big rules officially!',
      zh: '先脱敏替换成【乙方】，关键条款自己再核对，安全又省心！'
    }
  },
  {
    id: 'df4',
    tag: { en: 'Beat Flattery Bias', zh: '打破盲目夸奖' },
    scenario: {
      en: 'Lin is tempted to spend ¥2,800 on a tablet and asks AI:',
      zh: '小林冲动想花 2800 元买新平板，于是这样问 AI：'
    },
    badInput: {
      en: '"Give me 5 reasons why buying this tablet today will make me study way harder!"',
      zh: '“快给我找 5 个理由，证明今天买了这台平板我一定会天天爱上学习！”'
    },
    badResult: {
      en: 'AI plays cheerleader and hypes you into an impulse buy without mentioning downsides!',
      zh: 'AI 秒变导购拉拉队，顺着你猛夸，绝口不提吃灰风险！'
    },
    options: {
      en: [
        { id: 'a', text: 'Ask: "Give 3 honest reasons students stop using tablets after a month, plus a 7-day paper test first."', correct: true },
        { id: 'b', text: 'Ask AI to pick the most expensive model in the store.', correct: false },
        { id: 'c', text: 'Only read the positive points and ignore your budget.', correct: false }
      ],
      zh: [
        { id: 'a', text: '反过来问：“给我 3 个学生买完平板一个月就吃灰的真实原因，再给一个零成本试水一周的办法。”', correct: true },
        { id: 'b', text: '让 AI 直接推荐店里最顶配最贵的那款。', correct: false },
        { id: 'c', text: '只听好话，完全不提自己的预算限制。', correct: false }
      ]
    },
    upgradedResult: {
      en: 'Honest Check: (1) Video apps distract fast, (2) Stylus accessories add ¥600+, (3) Laptop already covers typing. Try 7 days of distraction-free library notes first!',
      zh: '冷静提醒：(1) 很容易变成追剧神器；(2) 手写笔保护壳还要多花五六百；(3) 现有电脑已够用。建议先在图书馆坚持无手机记笔记 7 天再决定！'
    },
    takeaway: {
      en: 'Ask AI for downsides & a cheap trial to make calm, smart choices!',
      zh: '主动让 AI 挑毛病 + 给低成本试错方案，再也不冲动踩坑！'
    }
  }
];

export const BADGES_DEF = [
  { id: 'first_step', icon: 'spark', color: 'blue', title: { en: 'First Spark', zh: '初露锋芒' }, desc: { en: 'Complete your very first mission', zh: '完成你的第 1 个关卡' } },
  { id: 'speed_fixer', icon: 'spark', color: 'emerald', title: { en: '60s Quick Fixer', zh: '60秒快手改造家' }, desc: { en: 'Win a Daily 60-Second Fix mini-game', zh: '通关一次每日 60 秒快修挑战' } },
  { id: 'jargon_buster', icon: 'book', color: 'teal', title: { en: 'Jargon Buster', zh: '术语终结者' }, desc: { en: 'Tap 3+ glossary terms to learn them', zh: '点开 3 个以上术语查看大白话解释' } },
  { id: 'unit1_clear', icon: 'pen', color: 'blue', title: { en: 'Human Voice', zh: '真人腔大师' }, desc: { en: 'Finish Unit 1 Real Practice', zh: '完成第 1 单元实战练习' } },
  { id: 'boss_hunter', icon: 'trophy', color: 'amber', title: { en: 'High Scorer', zh: '高分达人' }, desc: { en: 'Score 80+ on any Real Practice run', zh: '在任意实战练习中获得 80 分以上' } },
  { id: 'safety_shield', icon: 'shield', color: 'emerald', title: { en: 'Fact & Privacy Guard', zh: '安全核查卫士' }, desc: { en: 'Finish Unit 5: Double-Check & Stay Safe', zh: '完成第 5 单元安全与核查实战' } },
  { id: 'polyglot', icon: 'globe', color: 'sky', title: { en: 'Bilingual Explorer', zh: '双语探索者' }, desc: { en: 'Switch between English & 中文', zh: '体验中英文双语一键切换' } }
];

function synthesizeUpgradeStep(baseUnit) {
  const buildFor = (lc) => {
    const ls = baseUnit.teachIntro?.[lc]?.liveSwitches || baseUnit.teachIntro?.en?.liveSwitches || {};
    const sw = ls.switches || [];
    const s1 = sw[0] || { label: '+ Add Context', promptAdd: 'I am a beginner working on this.', replyResult: 'Tailored to your situation...' };
    const s2 = sw[1] || { label: '+ Add Clear Format', promptAdd: 'Give me 3 short plain-English steps.', replyResult: '1. Clear goal; 2. Key steps; 3. Quick check!' };
    return {
      weakPrompt: ls.basePrompt || 'Help me with this.',
      weakReply: ls.baseReply || 'Here is generic advice...',
      chips: [
        { id: 'c1', label: s1.label, addText: s1.promptAdd, replyBoost: s1.replyResult },
        { id: 'c2', label: s2.label, addText: s2.promptAdd, replyBoost: s2.replyResult }
      ]
    };
  };
  return { en: buildFor('en'), zh: buildFor('zh') };
}

export function getUnitForPersona(unitId, persona = 'student', customUnits = []) {
  const allUnits = [...UNITS_BASE, ...(customUnits || [])];
  const base = allUnits.find((u) => u.id === unitId) || allUnits[0];
  const p = ['student', 'worker', 'curious'].includes(persona) ? persona : 'student';

  const resolveNode = (node) => {
    const pCopy = node.personaCopy?.[p] || node.personaCopy?.student || {};
    const merged = {
      ...node,
      ...pCopy
    };
    if (merged.type === 'spot_flaw' && !merged.upgradeStep) {
      merged.upgradeStep = synthesizeUpgradeStep(base);
    }
    return merged;
  };

  return {
    ...base,
    nodesList: [resolveNode(base.nodes.n1), resolveNode(base.nodes.n2), resolveNode(base.nodes.n3)]
  };
}
