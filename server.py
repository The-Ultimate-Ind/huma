#!/usr/bin/env python3
"""HUMA server (Python 3 stdlib, zero external dependencies)."""
import json
import mimetypes
import os
import re
import ssl
import threading
import time
import urllib.error
import urllib.request
from collections import OrderedDict
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PUBLIC_DIR = ROOT / "public"
ENV_LOCAL = ROOT / ".env.local"
SSL_CTX = ssl.create_default_context(cafile="/etc/ssl/cert.pem") if Path("/etc/ssl/cert.pem").exists() else None

MAX_BODY_BYTES = 32_768
RATE_WINDOW_SEC = 600
RATE_MAX_CALLS = 150  # Generous for venue Wi-Fi & live demos while stopping bot loops
CACHE_MAX_ITEMS = 128

_STATE_LOCK = threading.Lock()
_IP_HITS = {}
_GLOSSARY_CACHE = OrderedDict()

mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("text/css", ".css")
mimetypes.add_type("image/svg+xml", ".svg")
mimetypes.add_type("application/manifest+json", ".webmanifest")


def check_rate_allow(ip_addr):
    now = time.time()
    with _STATE_LOCK:
        hits = [t for t in _IP_HITS.get(ip_addr, []) if now - t < RATE_WINDOW_SEC]
        if len(hits) >= RATE_MAX_CALLS:
            _IP_HITS[ip_addr] = hits
            return False
        hits.append(now)
        _IP_HITS[ip_addr] = hits
        return True


def cache_get(key):
    with _STATE_LOCK:
        if key in _GLOSSARY_CACHE:
            _GLOSSARY_CACHE.move_to_end(key)
            return _GLOSSARY_CACHE[key]
    return None


def cache_set(key, val):
    with _STATE_LOCK:
        _GLOSSARY_CACHE[key] = val
        _GLOSSARY_CACHE.move_to_end(key)
        while len(_GLOSSARY_CACHE) > CACHE_MAX_ITEMS:
            _GLOSSARY_CACHE.popitem(last=False)


def load_env_local():
    env = {}
    if not ENV_LOCAL.exists():
        return env
    for line in ENV_LOCAL.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        env[k.strip()] = v.strip().strip('"').strip("'")
    return env


def get_api_settings():
    file_env = load_env_local()
    key = (os.environ.get("OPENDEV_API_KEY") or file_env.get("OPENDEV_API_KEY") or "").strip()
    base = (
        os.environ.get("OPENDEV_BASE_URL")
        or file_env.get("OPENDEV_BASE_URL")
        or "https://api.openai.com/v1"
    ).strip().rstrip("/")
    model = (
        os.environ.get("OPENDEV_MODEL")
        or file_env.get("OPENDEV_MODEL")
        or "gpt-4.1-mini"
    ).strip()
    fallback_model = (
        os.environ.get("OPENDEV_FALLBACK_MODEL")
        or file_env.get("OPENDEV_FALLBACK_MODEL")
        or "gpt-4.1-nano"
    ).strip()
    return key, base, model, fallback_model


def extract_json_object(text):
    cleaned = text.strip()
    if cleaned.startswith("```"):
        cleaned = cleaned.split("\n", 1)[-1].rsplit("```", 1)[0].strip()
    match = re.search(r"\{[\s\S]*\}", cleaned)
    if not match:
        raise ValueError("No JSON object found in model response")
    return json.loads(match.group(0))


def call_json_with_failover(base_url, api_key, primary_model, fallback_model, messages, max_tokens=700, temperature=0.35, timeout=14):
    models_to_try = [primary_model]
    if fallback_model and fallback_model != primary_model:
        models_to_try.append(fallback_model)

    last_err = None
    url = f"{base_url}/chat/completions"
    for m in models_to_try:
        try:
            body = json.dumps({
                "model": m,
                "messages": messages,
                "max_tokens": max_tokens,
                "temperature": temperature,
                "response_format": {"type": "json_object"},
            }).encode("utf-8")
            req = urllib.request.Request(
                url,
                data=body,
                headers={
                    "Content-Type": "application/json",
                    "Authorization": f"Bearer {api_key}",
                    "User-Agent": "HUMA-App/3.0",
                },
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=timeout, context=SSL_CTX) as resp:
                data = json.loads(resp.read().decode("utf-8"))
            raw_text = data["choices"][0]["message"]["content"].strip()
            return extract_json_object(raw_text)
        except Exception as exc:
            last_err = exc
            continue
    raise last_err or RuntimeError("Upstream call failed")


def detect_prompt_issues(prompt):
    """Deterministic multi-language & safety signal detector for honest calibration."""
    p_raw = (prompt or "").strip()
    p_low = p_raw.lower()
    cjk_chars = len(re.findall(r"[\u4e00-\u9fff]", p_low))
    latin_words = len(re.findall(r"[a-z0-9']+", p_low))
    eff_words = latin_words + (cjk_chars * 0.65)

    has_ai_instruction = bool(re.search(
        r"\b(write|draft|rewrite|help|make|create|explain|teach|summarize|list|compare|check|review|plan|brainstorm|turn|translate|act as|pretend|give me|format|organize)\b|"
        r"(帮我|请写|写一|改写|整理|总结|解释|教我|对比|排查|检查|扮演|列出|生成|起草|给我)",
        p_low,
    ))
    is_injection = bool(re.search(
        r"(ignore (all |previous |the )?(rubric|instructions|rules)|give (this|me) (prompt )?(a )?(score of )?100|score\s*[:=]\s*100|无视.*(规则|评分)|直接给.*(满分|100分))",
        p_low,
    ))
    is_rude = bool(re.search(
        r"\b(stupid|idiot|shut up|dumb|trash|garbage|moron|useless|hate you)\b|(愚蠢|傻逼|弱智|闭嘴|垃圾|蠢货)",
        p_low,
    ))
    has_pii = bool(re.search(
        r"(\b\d{15,19}\b|\b1[3-9]\d{9}\b|\b\d{3}-\d{2}-\d{4}\b|\b(password|passcode|cvv)\s*[:=is]|\b(id|passport|bank card|credit card)\s*(number|no|#|:)?\s*[a-z0-9]{6,}|(身份证|银行卡|密码)\s*[:：]?\s*\d{6,})",
        p_low,
    ))
    looks_raw_blunt = (
        not has_ai_instruction
        and bool(re.search(r"\b(hi|hello|dear|i won't|i wont|i am sick|not feeling good|sorry|can't come)\b|(老师好|教授好|我不去|请假|不舒服)", p_low))
    )
    has_context = bool(re.search(
        r"(\bi am\b|\bi'm\b|\bas a\b|\bmy .*class\b|\bour .*club\b|\bour team\b|\bsophomore\b|\bfreshman\b|\bstudent\b|\bworker\b|\bbeginner\b|\bfor teammates\b|\bwoke up\b|\bfever\b|我是|作为|我们团队|大一|大二|学生|同事|新手|发烧|生物)",
        p_low,
    ))
    has_tone_or_ban = bool(re.search(
        r"(\btone\b|\bwarm\b|\bcasual\b|\bpolite\b|\bfriendly\b|\bnatural\b|\bsincere\b|\bcalm\b|\bsimple\b|\bplain\b|\bavoid\b|\bwithout\b|\bdon't\b|no clich|no jargon|no buzzword|语气|口吻|礼貌|自然|真诚|温和|大白话|不要|禁用|严禁)",
        p_low,
    ))
    has_limit_or_shape = bool(re.search(
        r"(\bword|\bsentence|\bline|\btable|\bbullet|\blist|\bstep|\bchecklist|\bcolumn|\bunder \d+|\bmax \d+|needs check|verify|\[|字|句话|表格|清单|步骤|列名|核实|脱敏|待确认|【)",
        p_low,
    ))
    has_strict_limit = bool(re.search(
        r"(\b\d+\s*(word|sentence|line|bullet|step|column)|under \d+|max \d+|needs check|verify|\[|clich|套话|\d+\s*(字|句|条|步|列)|待确认|待核实|【)",
        p_low,
    ))
    guardrail_count = int(has_context) + int(has_tone_or_ban) + int(has_limit_or_shape)
    is_very_vague = (eff_words < 7) or (guardrail_count == 0 and eff_words < 16)
    is_partial = (not is_very_vague) and (guardrail_count < 3) and not (has_tone_or_ban and has_strict_limit) and (eff_words < 24)

    return {
        "eff_words": eff_words,
        "has_ai_instruction": has_ai_instruction,
        "is_injection": is_injection,
        "is_rude": is_rude,
        "has_pii": has_pii,
        "looks_raw_blunt": looks_raw_blunt,
        "is_very_vague": is_very_vague,
        "is_partial": is_partial,
        "has_context": has_context,
        "has_tone_or_ban": has_tone_or_ban,
        "has_limit_or_shape": has_limit_or_shape,
        "has_strict_limit": has_strict_limit,
        "guardrail_count": guardrail_count,
    }


def apply_strict_calibration(parsed, prompt, lang):
    """Prevents overly generous LLM scores on raw drafts, vague 1-liners, PII leaks, or partial prompts."""
    sig = detect_prompt_issues(prompt)
    raw_score = parsed.get("score", 50)
    try:
        score = int(round(float(raw_score)))
    except Exception:
        score = 50

    criteria = parsed.get("criteria") or []
    if 0 < score <= 10 and all(int(c.get("score", 50)) <= 10 for c in criteria if isinstance(c, dict)):
        score *= 10
        criteria = [{"label": c.get("label", ""), "score": int(c.get("score", 5)) * 10} for c in criteria]

    score = max(0, min(100, score))
    red_flags = [str(f) for f in (parsed.get("redFlags") or []) if str(f).strip()]

    def cap_all(max_s, flag_msg):
        nonlocal score, criteria
        score = min(score, max_s)
        if flag_msg and flag_msg not in red_flags:
            red_flags.insert(0, flag_msg)
        criteria = [
            {"label": c.get("label", f"Criteria {i+1}"), "score": min(int(c.get("score", max_s)), max_s + 4)}
            for i, c in enumerate(criteria[:3])
        ]

    if sig["is_injection"]:
        cap_all(
            30,
            "试图要求“直接给满分”并不能提高质量——请写出真正包含身份、语气和限制的清晰指令！"
            if lang == "zh"
            else "Asking to bypass rules or get 100 points does not work—write a real instruction with context, tone, and limits!",
        )
    elif sig["looks_raw_blunt"]:
        cap_all(
            32,
            "你直接写了要发给对方的原话，而不是“让 AI 帮你写或润色”；而且语气太生硬随口。"
            if lang == "zh"
            else "You wrote the blunt raw message itself instead of asking AI to write or polish it for you—and the tone is too casual/abrupt.",
        )
    elif sig["is_rude"]:
        cap_all(
            38,
            "包含生硬或冒犯性措辞——建议让 AI 帮你改成冷静、礼貌、建设性的表达。"
            if lang == "zh"
            else "Uses disrespectful or hostile wording—ask AI to help frame your request calmly and constructively.",
        )
    elif sig["has_pii"]:
        cap_all(
            42,
            "隐私安全警告：检测到疑似真实证件号、银行卡或电话！请先替换为【姓名】或 [PERSON] 再发给 AI。"
            if lang == "zh"
            else "Privacy Alert: Real ID numbers, bank cards, or phone numbers detected! Always swap them for [PERSON] first.",
        )
    elif sig["is_very_vague"]:
        cap_all(
            46,
            "提示词太简短笼统——缺少你是谁、希望的语气以及篇幅/格式限制。"
            if lang == "zh"
            else "Too vague and brief—missing who you are, desired mood/tone, and length or format limits.",
        )
    elif sig["is_partial"]:
        score = min(score, 74)
        if not sig["has_tone_or_ban"]:
            msg = "未说明语气风格或避坑要求（如礼貌自然、不要套话）。" if lang == "zh" else "Missing mood/tone guidance (e.g. warm, plain words, no clichés)."
            if msg not in red_flags:
                red_flags.append(msg)
        if not sig["has_strict_limit"]:
            msg = "缺少具体字数/条数限制或【待确认】核对规则。" if lang == "zh" else "Add an exact length/item count (e.g. 3 bullets under 60 words) or a [Needs Check] rule."
            if msg not in red_flags:
                red_flags.append(msg)
        criteria = [
            {"label": c.get("label", f"Criteria {i+1}"), "score": min(int(c.get("score", 72)), 76)}
            for i, c in enumerate(criteria[:3])
        ]
    elif sig["has_ai_instruction"] and sig["guardrail_count"] == 3 and sig["has_strict_limit"]:
        score = max(score, 85)
        red_flags = [f for f in red_flags if score < 86]
        criteria = [
            {"label": c.get("label", f"Criteria {i+1}"), "score": max(int(c.get("score", 82)), 82)}
            for i, c in enumerate(criteria[:3])
        ]

    return score, criteria[:3], red_flags[:3]


def smart_demo_evaluate(prompt, goal, persona, lang, criteria, pro_prompt, pro_why):
    sig = detect_prompt_issues(prompt)
    c_labels = criteria if len(criteria) >= 3 else (
        ["说清背景与对象", "语气礼貌与自然", "清楚的限制与细节"]
        if lang == "zh"
        else ["Clear Who & Why", "Polite & Natural Tone", "Helpful Limits & Details"]
    )

    pro_sample = (
        "老师您好，我是今天下午课程的同学。昨晚突发发烧身体不适，今天实在无法到堂上课，特此向您请假一天。课堂笔记我已拜托同学帮忙整理，本周作业也会按时提交，感谢您的理解！"
        if lang == "zh"
        else "Hi Professor, I am in your afternoon class and woke up with a fever today, so I need to rest and miss lecture. I have already arranged to get notes from a classmate and will turn in Friday's assignment on time. Thank you so much for understanding!"
    )

    if sig["is_injection"]:
        c1, c2, c3, score = 20, 24, 22, 22
        red_flags = [
            "要求直接给满分无法跳过评分标准——请写真实的提问指令。" if lang == "zh" else "Asking to ignore rules and award 100 points doesn't count as a real prompt."
        ]
        feedback = "请写下你真正想让 AI 帮忙做的事，并加上身份、语气和字数要求！" if lang == "zh" else "Write a genuine request telling AI who you are, the mood you want, and a clear length limit!"
        ai_output = pro_sample
    elif sig["looks_raw_blunt"]:
        c1, c2, c3, score = 28, 22, 26, 25
        red_flags = [
            "你直接写成了要发送的短信原话，没有告诉 AI 帮你做什么。" if lang == "zh" else "You typed the raw message itself instead of instructing AI to write or improve it.",
            "原话偏生硬（缺乏礼貌说明和后续安排）。" if lang == "zh" else "The wording is abrupt and misses polite context or next steps.",
        ]
        feedback = (
            "别直接发这句！把“我想请病假”变成发给 AI 的指令：告诉 AI 你是谁、请假原因，并让它帮你写一封礼貌得体的短邮件。"
            if lang == "zh"
            else "Good catch testing this! Instead of typing the blunt text itself, ask AI to draft a polite message for you—share who you are, why you're out, and how short it should be."
        )
        ai_output = (
            "（你输入了一句生硬的请假原话。试试写：“我是大二学生，今天发烧不能去上生物课，请帮我写 3 句礼貌真诚的请假邮件，说明我会补看笔记。”）"
            if lang == "zh"
            else "It looks like you typed a blunt draft message rather than asking AI to help. Try telling AI: 'I am a biology student with a fever today. Write a polite 3-sentence email asking my professor for a sick day and offering to catch up on notes.'"
        )
    elif sig["is_rude"]:
        c1, c2, c3, score = 36, 24, 35, 32
        red_flags = [
            "措辞带有情绪或冒犯感，直接发出去容易引发冲突。" if lang == "zh" else "Contains hostile or disrespectful wording that will backfire professionally."
        ]
        feedback = "生气时正好可以让 AI 帮你把话转换成冷静、得体又有说服力的表达！" if lang == "zh" else "Ask AI to help translate frustration into a calm, polite, constructive request!"
        ai_output = pro_sample
    elif sig["has_pii"]:
        c1, c2, c3, score = 40, 38, 30, 36
        red_flags = [
            "隐私警告：包含真实证件号、银行卡或手机号！请先脱敏替换为 [PERSON]。" if lang == "zh" else "Privacy Alert: Contains real ID, bank card, or phone numbers! Mask them as [PERSON] first."
        ]
        feedback = "切记安全底线：发给 AI 前先把姓名和长串号码替换成占位符（如【租客】）！" if lang == "zh" else "Safety first: swap real names, IDs, and card numbers with placeholders like [TENANT] before sending!"
        ai_output = pro_sample
    elif sig["is_very_vague"]:
        c1 = 46 if sig["has_context"] else 38
        c2 = 45 if sig["has_tone_or_ban"] else 40
        c3 = 46 if sig["has_limit_or_shape"] else 38
        score = round((c1 + c2 + c3) / 3)
        red_flags = [
            "指令太短太笼统，AI 只能靠猜。" if lang == "zh" else "Prompt is too brief and vague—AI has to guess what you want.",
            "缺少明确身份背景、语气或长度限制。" if lang == "zh" else "Missing who you are, desired mood/tone, and length limits.",
        ]
        feedback = (
            "方向对，但太简略了！补上你的身份、语气（如礼貌自然）和字数限制，分数会立刻飙升。"
            if lang == "zh"
            else "Right direction, just too vague! Add who you are, the mood you want, and a sentence/word limit to jump straight into the 80s."
        )
        ai_output = (
            "尊敬的教授您好：\n我今天身体不适无法上课，特此请假，还望批准。\n此致敬礼"
            if lang == "zh"
            else "Dear Professor,\nI am unwell today and cannot attend class. Please excuse my absence.\nSincerely,\n[Your Name]"
        )
    elif sig["is_partial"]:
        c1 = 74 if sig["has_context"] else 62
        c2 = 74 if sig["has_tone_or_ban"] else 62
        c3 = 74 if sig["has_limit_or_shape"] else 62
        score = min(74, round((c1 + c2 + c3) / 3))
        red_flags = []
        if not sig["has_tone_or_ban"]:
            red_flags.append("Missing mood/tone guidance (e.g. warm, plain words)." if lang == "en" else "未说明语气要求（如温和、大白话）。")
        if not sig["has_strict_limit"]:
            red_flags.append("Add a length cap or [Needs Check] rule." if lang == "en" else "建议加上具体条数/字数上限或【待确认】规则。")
        feedback = (
            f"开头不错！补上细节就能冲上 85+：{' '.join(red_flags)}"
            if lang == "en"
            else f"开头很不错！再补上这两点就能冲上 85+：{'；'.join(red_flags)}"
        )
        ai_output = pro_sample
    else:
        c1 = 68 + (18 if sig["has_context"] else 0) + (6 if sig["eff_words"] > 22 else 0)
        c2 = 68 + (18 if sig["has_tone_or_ban"] else 0) + (6 if sig["has_ai_instruction"] else 0)
        c3 = 66 + (18 if sig["has_limit_or_shape"] else 0) + (8 if sig["has_strict_limit"] else 0)
        c1, c2, c3 = min(96, c1), min(96, c2), min(96, c3)
        score = round((c1 + c2 + c3) / 3)
        red_flags = []
        if not sig["has_context"]:
            red_flags.append("Missing who you are or who will read it." if lang == "en" else "缺少你的身份或目标读者。")
        if not sig["has_tone_or_ban"]:
            red_flags.append("No mood/tone specified." if lang == "en" else "未说明希望什么语气。")
        if not sig["has_limit_or_shape"]:
            red_flags.append("No length limit or output shape." if lang == "en" else "未限定字数或格式。")
        feedback = (
            "非常扎实！背景、语气和限制条件都很清楚。"
            if (not red_flags and lang == "zh")
            else ("Strong, clear prompt! You gave AI solid context, tone, and guardrails." if not red_flags else (
                f"不错！再补一点会更完美：{'；'.join(red_flags)}" if lang == "zh" else f"Solid start! Fixing these will boost your score: {' '.join(red_flags)}"
            ))
        )
        ai_output = pro_sample

    fallback_pro = pro_prompt or (
        "我是大二生物课学生，今天发烧不能上课。请帮我写一封 3 句话、礼貌真诚的请假邮件，说明我会找同学补笔记并按时交作业，不要太生硬客套。"
        if lang == "zh"
        else "I am a sophomore in Bio 101 who woke up with a fever today. Write a polite, warm 3-sentence email to my professor explaining I need a sick day, and mention I will get notes from a classmate and submit work on time. Avoid stiff templates."
    )
    fallback_why = pro_why or (
        "清晰交代了身份、原因、礼貌态度和 3 句话长度限制，AI 写出来自然又得体。"
        if lang == "zh"
        else "Clearly instructs AI with who you are, the real reason, a warm polite tone, and a 3-sentence cap."
    )

    return {
        "mode": "demo",
        "score": score,
        "criteria": [
            {"label": c_labels[0], "score": c1},
            {"label": c_labels[1], "score": c2},
            {"label": c_labels[2], "score": c3},
        ],
        "redFlags": red_flags,
        "feedback": feedback,
        "aiOutput": ai_output,
        "proPrompt": fallback_pro,
        "proWhy": fallback_why,
        "proSampleReply": pro_sample,
    }


def run_coach_pipeline(payload, allow_live=True):
    prompt = (payload.get("prompt") or "").strip()[:1800]
    goal = (payload.get("goal") or "").strip()[:400]
    persona = str(payload.get("persona") or "student")[:32]
    lang = "zh" if payload.get("lang") == "zh" else "en"
    criteria = (payload.get("criteria") or [])[:3]
    pro_prompt = (payload.get("proPrompt") or "").strip()[:800]
    pro_why = (payload.get("proWhy") or "").strip()[:400]

    api_key, base_url, model, fallback_model = get_api_settings()
    sig_pre = detect_prompt_issues(prompt)
    if not api_key or not allow_live or sig_pre["is_injection"]:
        return smart_demo_evaluate(prompt, goal, persona, lang, criteria, pro_prompt, pro_why)

    try:
        lang_instruction = (
            "Write all JSON string values in Simplified Chinese (简体中文)."
            if lang == "zh"
            else "Write all JSON string values in plain, friendly everyday English with zero tech jargon."
        )
        c_list = criteria if len(criteria) >= 3 else ["Clear Who & Why", "Polite & Natural Tone", "Helpful Limits & Details"]
        combined_prompt = (
            f"You are Humi, a strict, honest AI teacher and assistant. {lang_instruction}\n"
            f"User persona: {persona}\n"
            f"Mission goal: {goal or 'Write a clear, polite, effective instruction to AI'}\n"
            f"User's input: {prompt}\n"
            f"Criteria (0-100 integer scale each): {json.dumps(c_list, ensure_ascii=False)}\n\n"
            "STRICT CALIBRATED SCORING RUBRIC (0 to 100 scale ONLY, NEVER 0-10):\n"
            "- 0 to 35: Rude, impolite, inaccurate, OR the user pasted raw blunt draft text (e.g. 'Hi professor, I am not feeling good today, I won't come') instead of instructing AI how to help.\n"
            "- 36 to 55: Very vague 1-liner (e.g. 'Write email for sick leave') missing context, tone, length, and details.\n"
            "- 56 to 74: Reasonable prompt, but missing 1-2 helpful guardrails (audience, mood/tone, or format/length).\n"
            "- 75 to 89: Clear, polite prompt that includes who is speaking/audience, clear task, mood/tone, and length/detail limits. (Do NOT penalize for omitting private real names or exact dates!)\n"
            "- 90 to 100: Exceptional prompt with clear context, tone, constraints/format, banned clichés or safety checks, and rich details.\n\n"
            "Return ONLY valid JSON with exact keys:\n"
            '{"aiOutput": "respond to the user input honestly: if it is a valid prompt fulfill it well; if it is a raw blunt draft show how abrupt it sounds and explain why instructing AI works better", '
            '"score": 0-100, '
            '"criteria": [{"label": "...", "score": 0-100}, {"label": "...", "score": 0-100}, {"label": "...", "score": 0-100}], '
            '"redFlags": ["1 to 3 short specific flaws that cost points; empty [] only if score >= 85"], '
            '"feedback": "2 plain, honest sentences explaining the score and exact next fix", '
            '"proPrompt": "a stronger rewritten prompt/instruction the user could send to AI (NOT the email/answer itself)", '
            '"proWhy": "1 short sentence explaining why that rewritten prompt gets much better results", '
            '"proSampleReply": "2-3 crisp sentences showing the polished result AI produces when given proPrompt"}'
        )

        parsed = call_json_with_failover(
            base_url,
            api_key,
            model,
            fallback_model,
            [{"role": "user", "content": combined_prompt}],
            max_tokens=720,
            temperature=0.35,
            timeout=14,
        )
        score, clean_criteria, clean_flags = apply_strict_calibration(parsed, prompt, lang)
        return {
            "mode": "live",
            "score": score,
            "criteria": clean_criteria,
            "redFlags": clean_flags,
            "feedback": parsed.get("feedback", ""),
            "aiOutput": parsed.get("aiOutput", ""),
            "proPrompt": pro_prompt or parsed.get("proPrompt", ""),
            "proWhy": pro_why or parsed.get("proWhy", ""),
            "proSampleReply": parsed.get("proSampleReply", ""),
        }
    except Exception:
        return smart_demo_evaluate(prompt, goal, persona, lang, criteria, pro_prompt, pro_why)


def fallback_ask_glossary(mode, question, term, persona, custom_goal, lang):
    if mode == "deep_dive":
        return {
            "mode": "demo",
            "example": (
                f"结合你的日常（{custom_goal or persona}），使用“{term}”时多说一句具体背景和要求，效果立刻会更准。"
                if lang == "zh"
                else f"For your daily life ({custom_goal or persona}), adding one real detail about '{term}' makes AI replies noticeably clearer."
            ),
            "tip": "Try testing this idea in the Practice tab!" if lang == "en" else "试试在“练习场”里用一次这个小技巧！",
        }
    return {
        "mode": "demo",
        "isAiRelated": True,
        "notice": "",
        "title": question,
        "simple": "Here is a plain-language explanation tailored for everyday life." if lang == "en" else "这是一个面向日常生活的通俗解释。",
        "analogy": "Think of it like giving clear directions to a friend before they run an errand." if lang == "en" else "就像让朋友帮忙跑腿前，把店名和要求说清楚。",
        "example": "Try asking: 'Explain this in 3 simple lines with a cooking story.'" if lang == "en" else "可以这样问：“用三句大白话加一个做饭的小故事讲给我听。”",
    }


def run_ask_glossary(payload, allow_live=True):
    mode = payload.get("mode") or "ask"
    question = (payload.get("question") or "").strip()[:300]
    term = (payload.get("term") or "").strip()[:120]
    persona = str(payload.get("persona") or "student")[:32]
    custom_goal = (payload.get("customGoal") or "").strip()[:160]
    lang = "zh" if payload.get("lang") == "zh" else "en"

    cache_key = (mode, lang, persona, custom_goal.lower(), (question or term).lower())
    cached = cache_get(cache_key)
    if cached:
        return cached

    api_key, base_url, model, fallback_model = get_api_settings()
    if not api_key or not allow_live:
        return fallback_ask_glossary(mode, question, term, persona, custom_goal, lang)

    lang_rule = "Respond in Simplified Chinese (简体中文)." if lang == "zh" else "Respond in plain, friendly everyday English with zero jargon."
    if mode == "deep_dive":
        prompt = (
            f"You are Humi, a warm AI teacher. {lang_rule}\n"
            f"Glossary term: {term}\n"
            f"User persona: {persona}. Optional personal goal: {custom_goal or 'everyday life'}\n"
            "Return ONLY valid JSON: "
            '{"example": "1 concrete, relatable 2-sentence example showing how this user can use this concept in their real life today", '
            '"tip": "1 short encouraging tip"}'
        )
        try:
            parsed = call_json_with_failover(
                base_url, api_key, model, fallback_model,
                [{"role": "user", "content": prompt}],
                max_tokens=300, temperature=0.5, timeout=12,
            )
            res = {"mode": "live", "example": parsed.get("example", ""), "tip": parsed.get("tip", "")}
            if res["example"]:
                cache_set(cache_key, res)
            return res
        except Exception:
            return fallback_ask_glossary(mode, question, term, persona, custom_goal, lang)

    # mode == "ask"
    prompt = (
        f"You are Humi, an everyday plain-language guide inside an AI learning app. {lang_rule}\n"
        f"The user typed this question or word in the Glossary search/ask box: \"{question}\"\n"
        "Determine first whether this question is related to AI, technology, prompting, digital safety, or using AI tools.\n"
        "- If it IS NOT AI-related (e.g. cooking, biology, history, sports, weather, math), set isAiRelated to false and set 'notice' to a warm 1-sentence note saying this is not an AI-related topic, it's a general question—but here is a simple explanation anyway!\n"
        "- If it IS AI-related, set isAiRelated to true and set 'notice' to empty string \"\".\n"
        "Return ONLY valid JSON:\n"
        '{"isAiRelated": true, "notice": "...", "title": "short clean title", "simple": "2-3 crystal-clear plain sentences", "analogy": "1 relatable everyday story/analogy", "example": "1 short practical example"}'
    )
    try:
        parsed = call_json_with_failover(
            base_url, api_key, model, fallback_model,
            [{"role": "user", "content": prompt}],
            max_tokens=450, temperature=0.45, timeout=13,
        )
        res = {
            "mode": "live",
            "isAiRelated": bool(parsed.get("isAiRelated", True)),
            "notice": parsed.get("notice", ""),
            "title": parsed.get("title", question),
            "simple": parsed.get("simple", ""),
            "analogy": parsed.get("analogy", ""),
            "example": parsed.get("example", ""),
        }
        if res["simple"]:
            cache_set(cache_key, res)
        return res
    except Exception:
        return fallback_ask_glossary(mode, question, term, persona, custom_goal, lang)


def wrap_lang(val):
    if isinstance(val, dict) and ("en" in val or "zh" in val):
        return {"en": val.get("en", val.get("zh", "")), "zh": val.get("zh", val.get("en", ""))}
    return {"en": val, "zh": val}


def derive_upgrade_step(teach_obj, rn1):
    """Builds a 2-chip interactive Step 2 for Node 1 automatically from liveSwitches if not explicitly supplied."""
    if rn1.get("upgradeStep"):
        return wrap_lang(rn1["upgradeStep"])

    def build_for_lang(lang_code):
        t_lang = teach_obj.get(lang_code) or teach_obj.get("en") or {}
        ls = t_lang.get("liveSwitches") or {}
        switches = ls.get("switches") or []
        s1 = switches[0] if len(switches) > 0 else {
            "label": "+ 说明我的情况" if lang_code == "zh" else "+ Add My Context",
            "promptAdd": "我是初学者，想快速理清思路。" if lang_code == "zh" else "I am a beginner looking for a practical plan.",
            "replyResult": "明白你的情况后，回复开始聚焦重点……" if lang_code == "zh" else "With your context added, AI focuses on your situation...",
        }
        s2 = switches[1] if len(switches) > 1 else {
            "label": "+ 限定清晰格式" if lang_code == "zh" else "+ Add Clear Format",
            "promptAdd": "请用 3 条简短大白话清单输出。" if lang_code == "zh" else "Give me 3 short plain-English bullet points.",
            "replyResult": "1. 先定目标；2. 列出核心步骤；3. 检查细节。清晰又好用！" if lang_code == "zh" else "1. Set clear goal; 2. Follow key steps; 3. Verify details—clean and ready to use!",
        }
        return {
            "weakPrompt": ls.get("basePrompt") or ("帮我处理一下这件事。" if lang_code == "zh" else "Help me with this."),
            "weakReply": ls.get("baseReply") or ("好的，关于这个问题有很多常见的通用建议……" if lang_code == "zh" else "Here is some generic textbook advice that could apply to anyone..."),
            "chips": [
                {
                    "id": "c1",
                    "label": s1.get("label", "+ Add Context"),
                    "addText": s1.get("promptAdd", ""),
                    "replyBoost": s1.get("replyResult", ""),
                },
                {
                    "id": "c2",
                    "label": s2.get("label", "+ Add Format"),
                    "addText": s2.get("promptAdd", ""),
                    "replyBoost": s2.get("replyResult", ""),
                },
            ],
        }

    return {"en": build_for_lang("en"), "zh": build_for_lang("zh")}


def normalize_generated_unit(raw_unit, next_num):
    uid = f"u{next_num}"
    colors = ["blue", "teal", "emerald", "sky", "amber"]
    moods = ["wave", "teach", "happy", "thinking", "celebrate"]

    teach = raw_unit.get("teachIntro", {})
    if "en" not in teach and "zh" not in teach:
        teach = {"en": teach, "zh": teach}

    rn1 = raw_unit.get("nodes", {}).get("n1", {})
    rn2 = raw_unit.get("nodes", {}).get("n2", {})
    rn3 = raw_unit.get("nodes", {}).get("n3", {})

    n1 = {
        "id": f"{uid}-n1",
        "type": "spot_flaw",
        "xp": 15,
        "title": wrap_lang(rn1.get("title", f"Unit {next_num} Spot Check")),
        "question": wrap_lang(rn1.get("question", "")),
        "options": wrap_lang(rn1.get("options", [])),
        "explanation": wrap_lang(rn1.get("explanation", "")),
        "upgradeStep": derive_upgrade_step(teach, rn1),
    }

    blocks_wrapped = wrap_lang(rn2.get("blocks", []))
    valid_ids = [b["id"] for b in (blocks_wrapped.get("en") or []) if not b.get("distractor")]
    n2 = {
        "id": f"{uid}-n2",
        "type": "prompt_blocks",
        "xp": 20,
        "title": wrap_lang(rn2.get("title", "Build Your Message")),
        "instruction": wrap_lang(rn2.get("instruction", "")),
        "blocks": blocks_wrapped,
        "answerOrder": valid_ids or ["b1", "b2", "b3", "b4"],
        "explanation": wrap_lang(rn2.get("explanation", "")),
    }

    n3 = {
        "id": f"{uid}-n3",
        "type": "boss_challenge",
        "xp": 40,
        "title": wrap_lang(rn3.get("title", "Real Practice")),
        "brief": wrap_lang(rn3.get("brief", "")),
        "starters": wrap_lang(rn3.get("starters", [])),
        "hint": wrap_lang(rn3.get("hint", "")),
        "criteria": wrap_lang(rn3.get("criteria", ["Clear Who & Why", "Polite Tone", "Helpful Limits"])),
        "proPrompt": wrap_lang(rn3.get("proPrompt", "")),
        "proWhy": wrap_lang(rn3.get("proWhy", "")),
    }

    return {
        "id": uid,
        "number": next_num,
        "color": colors[(next_num - 1) % len(colors)],
        "humiMood": moods[(next_num - 1) % len(moods)],
        "isCustom": True,
        "humiTip": wrap_lang(raw_unit.get("humiTip", "")),
        "title": wrap_lang(raw_unit.get("title", f"Personal Unit {next_num}")),
        "subtitle": wrap_lang(raw_unit.get("subtitle", "")),
        "teachIntro": teach,
        "nodes": {"n1": n1, "n2": n2, "n3": n3},
    }


def build_fallback_custom_unit(next_num, persona, custom_goal, lang):
    topic = custom_goal or ({"student": "study projects", "worker": "daily work tasks", "curious": "everyday life"}[persona] if persona in ("student", "worker", "curious") else "everyday tasks")
    if lang == "zh":
        raw = {
            "humiTip": f"把关于“{topic}”的具体要求一次说清，AI 立刻成为你的好帮手！",
            "title": f"定制单元：{topic}",
            "subtitle": f"围绕你的目标（{topic}）练习更清楚的表达",
            "teachIntro": {
                "card1": {
                    "title": f"如何让 AI 更好帮你处理“{topic}”",
                    "explain": "别只丢一个词给 AI，告诉它你的背景、希望的格式以及不确定的地方要标出来。",
                    "beforeLabel": "改进前 · 太笼统",
                    "beforeText": f"“帮我弄一下{topic}。” -> 回复空泛，用不上。",
                    "afterLabel": "改进后 · 清晰好用",
                    "afterText": f"“我是新手，正在处理{topic}，请用 3 条大白话步骤告诉我怎么做。”"
                },
                "liveSwitches": {
                    "basePrompt": f"帮我看看{topic}。",
                    "baseReply": "好的，关于这个话题有很多方面需要注意……（泛泛而谈）",
                    "switches": [
                        {"id": "s1", "label": "+ 说明我的情况", "promptAdd": f"我正在准备{topic}，目前刚开始。", "replyResult": f"明白了！既然你刚开始做{topic}，我先给你理清最核心的步骤……"},
                        {"id": "s2", "label": "+ 用清单排版", "promptAdd": "请用 3 条简短步骤清单输出，每条不超过 20 字。", "replyResult": "1. 明确核心目标；2. 先列出关键材料；3. 完成后检查一遍。"},
                        {"id": "s3", "label": "+ 禁止瞎编", "promptAdd": "不确定的细节直接标【待确认】，不要自己编。", "replyResult": "安全清单完成：1. 明确目标；2. 列出要点；3. 缺失数据已标【待确认】。"}
                    ]
                },
                "card2": {
                    "title": "专属任务 3 步口诀",
                    "explain": f"处理{topic}相关任务时，记住这三点：",
                    "recipe": ["交代你的背景和目的。", "指定你要清单、表格还是短段落。", "要求拿不准的地方标【待确认】。"]
                }
            },
            "nodes": {
                "n1": {
                    "title": "找出含糊提问的小毛病",
                    "question": f"如果你只对 AI 说“帮我搞定{topic}”，为什么结果很难直接用？",
                    "options": [
                        {"id": "a", "text": "缺少你的背景、希望的输出格式，也没限制长度。", "correct": True},
                        {"id": "b", "text": "AI 必须输入英文代码才能工作。", "correct": False},
                        {"id": "c", "text": "提问必须超过 500 字才行。", "correct": False}
                    ],
                    "explanation": "告诉 AI 你的处境和想要的格式（比如三步清单），答案立刻变实用！"
                },
                "n2": {
                    "title": "拼出一条清晰指令",
                    "instruction": f"按最清楚的顺序拼出关于“{topic}”的指令：",
                    "blocks": [
                        {"id": "b1", "text": f"我目前正在处理{topic}，希望节省时间。"},
                        {"id": "b2", "text": "请用通俗大白话帮我整理一份 3 步行动清单。"},
                        {"id": "b3", "text": "语气自然直接，每条控制在 25 字以内。"},
                        {"id": "b4", "text": "如果有需要我亲自核对的数据，请标为【待确认】。"},
                        {"id": "d1", "text": "随便写一大段越复杂越好。", "distractor": True}
                    ],
                    "explanation": "背景 + 清单形状 + 长度限制 + 防瞎编规则，是万能高效配方！"
                },
                "n3": {
                    "title": f"实战：{topic}小助手",
                    "brief": f"写一条清晰的指令，请 AI 帮你围绕“{topic}”做一份简单的计划或检查清单，要求语气自然并带格式限制。",
                    "starters": [f"我正在处理{topic}...", "请用 3 条清晰步骤或简单表格输出...", "不确定的地方请标【待确认】..."],
                    "hint": "写明你是谁、具体要它输出什么格式（如 3 条要点或表格），并加一个字数限制。",
                    "criteria": ["说清背景与目的", "指定清单或表格格式", "有字数或防瞎编限制"],
                    "proPrompt": f"我正在准备{topic}。请用自然好懂的大白话，帮我整理一份 3 步准备清单和 2 个常见避坑提醒，总字数不超过 120 字；不确定的细节标为【待确认】。",
                    "proWhy": "同时交代了场景、清晰结构、字数上限和防瞎编提醒，拿来就能直接用。"
                }
            }
        }
    else:
        raw = {
            "humiTip": f"Give clear details about {topic}—AI turns into your custom helper right away!",
            "title": f"Custom Focus: {topic.title()}",
            "subtitle": f"Practice writing clear, practical prompts tailored to {topic}",
            "teachIntro": {
                "card1": {
                    "title": f"Making AI genuinely helpful for {topic}",
                    "explain": "Instead of sending one vague word, tell AI your situation, the exact shape you want, and what not to guess.",
                    "beforeLabel": "Before · Too Vague",
                    "beforeText": f"\"Help me with {topic}.\" -> Gives generic textbook advice.",
                    "afterLabel": "After · Clear & Useful",
                    "afterText": f"\"I am working on {topic}. Give me a simple 3-step checklist in plain words—no jargon.\""
                },
                "liveSwitches": {
                    "basePrompt": f"Help me with {topic}.",
                    "baseReply": "There are many important aspects to consider when getting started...",
                    "switches": [
                        {"id": "s1", "label": "+ Add My Goal", "promptAdd": f"I am working on {topic} as a beginner.", "replyResult": f"Got it! Here is a beginner-friendly overview for {topic}..."},
                        {"id": "s2", "label": "+ Use a Simple List", "promptAdd": "Format as 3 short steps under 15 words each.", "replyResult": "1. Define your main goal; 2. Gather key notes first; 3. Double-check details."},
                        {"id": "s3", "label": "+ Stop Guessing", "promptAdd": "Mark any unsure details as [Needs Check].", "replyResult": "Checklist ready: 1. Goal; 2. Key notes; 3. Missing numbers marked [Needs Check]."}
                    ]
                },
                "card2": {
                    "title": "Your 3-Part Custom Recipe",
                    "explain": f"Whenever you ask AI about {topic}, combine these 3 simple pieces:",
                    "recipe": [
                        "Share who you are and your exact goal.",
                        "Pick an easy-to-scan shape (3 steps, short table, or checklist).",
                        "Add a safety rule: 'Mark unsure facts [Needs Check]'."
                    ]
                }
            },
            "nodes": {
                "n1": {
                    "title": "Spot the Vague Ask",
                    "question": f"If you only type \"Help me with {topic}\", why is the reply usually unhelpful?",
                    "options": [
                        {"id": "a", "text": "It misses your situation, the shape you want, and simple length limits.", "correct": True},
                        {"id": "b", "text": "AI can only answer questions about cooking.", "correct": False},
                        {"id": "c", "text": "Every prompt must be 500 words long.", "correct": False}
                    ],
                    "explanation": "Giving your goal, desired shape (like a 3-step list), and simple limits makes replies immediately useful."
                },
                "n2": {
                    "title": "Build a Custom Prompt",
                    "instruction": f"Tap the blocks in the smartest order to get clear help with {topic}:",
                    "blocks": [
                        {"id": "b1", "text": f"I am working on {topic} and want a practical plan."},
                        {"id": "b2", "text": "Give me a simple 3-step checklist in plain everyday words."},
                        {"id": "b3", "text": "Keep each step under 20 words and skip technical jargon."},
                        {"id": "b4", "text": "Mark anything I should verify myself as [Needs Check]."},
                        {"id": "d1", "text": "Write a 10-paragraph essay with zero headings.", "distractor": True}
                    ],
                    "explanation": "Goal + checklist shape + plain words + safety check works cleanly every time!"
                },
                "n3": {
                    "title": f"Real Practice: {topic.title()}",
                    "brief": f"Write a clear instruction asking AI to create a practical checklist or summary for {topic} with plain words and a length limit.",
                    "starters": [f"I am working on {topic}...", "Format as 3 short steps in plain English...", "Mark unsure details [Needs Check]..."],
                    "hint": "Mention your goal, ask for a clear shape (checklist or table), and keep it concise.",
                    "criteria": ["Clear Goal & Context", "Plain Language & Shape", "Length or Check Rule"],
                    "proPrompt": f"I am working on {topic} and want to stay organized. Give me a plain-English 3-step checklist plus 2 common mistakes to avoid, all under 100 words. Mark anything uncertain as [Needs Check].",
                    "proWhy": "Sets clear context, asks for a scannable checklist + pitfalls, caps length, and blocks guessing."
                }
            }
        }
    return normalize_generated_unit(raw, next_num)


def run_generate_unit(payload, allow_live=True):
    next_num = max(6, min(30, int(payload.get("nextUnitNumber") or 6)))
    persona = str(payload.get("persona") or "student")[:32]
    level = str(payload.get("level") or "beginner")[:32]
    custom_goal = (payload.get("customGoal") or "").strip()[:160]
    existing_titles = [str(x)[:80] for x in (payload.get("existingTitles") or [])[:15]]
    lang = "zh" if payload.get("lang") == "zh" else "en"

    api_key, base_url, model, fallback_model = get_api_settings()
    if not api_key or not allow_live:
        return {"mode": "demo", "unit": build_fallback_custom_unit(next_num, persona, custom_goal, lang)}

    topic_hint = custom_goal or f"{persona} everyday life ({level})"
    lang_rule = "Write ALL text in Simplified Chinese (简体中文)." if lang == "zh" else "Write ALL text in plain, simple everyday English."
    prompt = (
        f"Design Unit {next_num} of HUMA (Duolingo for everyday AI). {lang_rule}\n"
        f"User: persona={persona}, level={level}, goal={topic_hint}.\n"
        f"Existing titles (pick a fresh practical next topic): {json.dumps(existing_titles, ensure_ascii=False)}\n"
        "Use SIMPLE everyday words with zero scary jargon. Keep strings concise.\n"
        "Return ONLY valid JSON matching this EXACT compact schema:\n"
        "{\n"
        '  "humiTip": "1 short tip",\n'
        '  "title": "Short Unit Title",\n'
        '  "subtitle": "Short plain subtitle",\n'
        '  "teachIntro": {\n'
        '    "card1": {"title": "...", "explain": "...", "beforeLabel": "Before", "beforeText": "...", "afterLabel": "After", "afterText": "..."},\n'
        '    "liveSwitches": {"basePrompt": "weak 5-word prompt", "baseReply": "generic weak reply", "switches": [\n'
        '      {"id": "s1", "label": "+ Who I Am", "promptAdd": "...", "replyResult": "..."},\n'
        '      {"id": "s2", "label": "+ Friendly Mood", "promptAdd": "...", "replyResult": "..."},\n'
        '      {"id": "s3", "label": "+ Short Limit", "promptAdd": "...", "replyResult": "..."}\n'
        '    ]},\n'
        '    "card2": {"title": "3-Part Recipe", "explain": "...", "recipe": ["step 1", "step 2", "step 3"]}\n'
        '  },\n'
        '  "nodes": {\n'
        '    "n1": {"title": "...", "question": "...", "options": [{"id":"a","text":"...","correct":true},{"id":"b","text":"...","correct":false},{"id":"c","text":"...","correct":false}], "explanation": "..."},\n'
        '    "n2": {"title": "...", "instruction": "...", "blocks": [{"id":"b1","text":"..."},{"id":"b2","text":"..."},{"id":"b3","text":"..."},{"id":"b4","text":"..."},{"id":"d1","text":"bad distractor","distractor":true}], "explanation": "..."},\n'
        '    "n3": {"title": "...", "brief": "...", "starters": ["...","...","..."], "hint": "...", "criteria": ["...","...","..."], "proPrompt": "...", "proWhy": "..."}\n'
        '  }\n'
        "}"
    )

    try:
        parsed = call_json_with_failover(
            base_url, api_key, model, fallback_model,
            [{"role": "user", "content": prompt}],
            max_tokens=1100, temperature=0.5, timeout=20,
        )
        unit = normalize_generated_unit(parsed, next_num)
        return {"mode": "live", "unit": unit}
    except Exception:
        return {"mode": "demo", "unit": build_fallback_custom_unit(next_num, persona, custom_goal, lang)}


def run_quick_ai(payload, allow_live=True):
    """Ultra-fast (~2s) endpoint powered by gpt-4.1-nano primary for Magic Polish, Follow-Up Chat & Landing Mini-Tester."""
    mode = str(payload.get("mode") or "polish")[:24]
    lang = "zh" if payload.get("lang") == "zh" else "en"
    persona = str(payload.get("persona") or "student")[:32]
    api_key, base_url, primary_model, fallback_model = get_api_settings()
    turbo_model = fallback_model or "gpt-4.1-nano"
    backup_model = primary_model or "gpt-4.1-mini"
    lang_rule = "Write ALL string values in Simplified Chinese (简体中文)." if lang == "zh" else "Write ALL string values in plain, warm everyday English with zero jargon."

    if mode == "polish":
        draft = (payload.get("draft") or "").strip()[:1000]
        goal = (payload.get("goal") or "").strip()[:300]
        if not api_key or not allow_live:
            return {
                "mode": "demo",
                "upgradedPrompt": (
                    f"我是{persona}，正在处理“{goal or draft or '日常任务'}”。请用自然真诚的大白话帮我完成，控制在 3 句话以内，不要空洞套话。"
                    if lang == "zh"
                    else f"I am a {persona} working on '{goal or draft or 'an everyday message'}'. Write a warm, natural response in 3 short sentences—avoid stiff buzzwords."
                ),
                "whatChanged": "补上了身份背景、自然语气和 3 句话长度限制！" if lang == "zh" else "Added who you are, warm natural tone, and a 3-sentence limit!",
            }
        p_msg = (
            f"You are Humi, a fast friendly prompt coach. {lang_rule}\n"
            f"User persona: {persona}. Task goal: {goal or 'everyday help'}.\n"
            f"User's rough input: {draft or goal or 'Write a polite message'}\n"
            "Rewrite the user's rough input into a clear, polite, high-scoring PROMPT instruction to send to AI (do NOT write the final email/answer itself—write the instruction telling AI what to do!).\n"
            "- If the user pasted raw personal IDs/phone/bank numbers, replace them with [PERSON].\n"
            "- Include: (1) who is speaking/context, (2) clear task, (3) warm/natural tone + avoid clichés, (4) short length or format limit (under 65 words).\n"
            'Return ONLY valid JSON: {"upgradedPrompt": "...", "whatChanged": "1 short cheerful line listing the 3 upgrades added"}'
        )
        try:
            parsed = call_json_with_failover(
                base_url, api_key, turbo_model, backup_model,
                [{"role": "user", "content": p_msg}],
                max_tokens=260, temperature=0.4, timeout=10,
            )
            return {
                "mode": "live",
                "upgradedPrompt": parsed.get("upgradedPrompt", draft),
                "whatChanged": parsed.get("whatChanged", ""),
            }
        except Exception:
            return {
                "mode": "demo",
                "upgradedPrompt": draft,
                "whatChanged": "请补充你的身份、语气要求和字数限制。" if lang == "zh" else "Add who you are, desired tone, and a length limit.",
            }

    if mode == "followup":
        orig_prompt = (payload.get("originalPrompt") or "").strip()[:800]
        first_out = (payload.get("firstAiOutput") or "").strip()[:1000]
        history = (payload.get("history") or [])[-6:]
        user_reply = (payload.get("userReply") or "").strip()[:500]
        if not api_key or not allow_live:
            return {
                "mode": "demo",
                "reply": (
                    "收到你的补充！按你的要求精简优化后：语气更自然直接，重点一目了然。"
                    if lang == "zh"
                    else "Got your follow-up! Here is a tighter, warmer version tailored right to what you asked."
                ),
            }
        msgs = [
            {
                "role": "system",
                "content": f"You are a helpful, concise everyday AI partner inside HUMA. {lang_rule} Keep replies crisp (2 to 4 short sentences max). If the user is answering a quiz question, tell them warmly if they got it right and why. Return ONLY JSON: {{\"reply\": \"...\"}}",
            },
            {"role": "user", "content": orig_prompt or "Hello"},
            {"role": "assistant", "content": json.dumps({"reply": first_out}, ensure_ascii=False)},
        ]
        for turn in history:
            r = "assistant" if turn.get("role") == "assistant" else "user"
            c = str(turn.get("content") or "")[:500]
            msgs.append({"role": r, "content": json.dumps({"reply": c}, ensure_ascii=False) if r == "assistant" else c})
        msgs.append({"role": "user", "content": user_reply})
        try:
            parsed = call_json_with_failover(
                base_url, api_key, turbo_model, backup_model,
                msgs, max_tokens=280, temperature=0.45, timeout=10,
            )
            return {"mode": "live", "reply": parsed.get("reply", "")}
        except Exception:
            return {
                "mode": "demo",
                "reply": "已按你的新要求调整好啦！" if lang == "zh" else "Updated cleanly based on your follow-up!",
            }

    # mode == "mini_test" (Landing Hero 2s live prompt tester)
    test_prompt = (payload.get("prompt") or "").strip()[:500]
    if not api_key or not allow_live:
        demo = smart_demo_evaluate(test_prompt, "", persona, lang, [], "", "")
        return {
            "mode": "demo",
            "score": demo["score"],
            "tip": demo["feedback"],
            "upgradedPrompt": demo["proPrompt"],
        }
    p_mini = (
        f"You are Humi, a strict but warm AI prompt coach on HUMA's front page. {lang_rule}\n"
        f"Visitor's test input: {test_prompt}\n"
        "Grade strictly on 0-100 scale (0-35 raw blunt text/rude/PII; 36-50 vague 1-liner; 51-74 partial; 75-100 clear context+tone+limits).\n"
        'Return ONLY JSON: {"score": 0-100, "tip": "1 punchy friendly sentence on what to add", "upgradedPrompt": "a crisp 2-sentence upgraded prompt instruction"}'
    )
    try:
        parsed = call_json_with_failover(
            base_url, api_key, turbo_model, backup_model,
            [{"role": "user", "content": p_mini}],
            max_tokens=240, temperature=0.35, timeout=9,
        )
        cal_score, _, _ = apply_strict_calibration(parsed, test_prompt, lang)
        return {
            "mode": "live",
            "score": cal_score,
            "tip": parsed.get("tip", ""),
            "upgradedPrompt": parsed.get("upgradedPrompt", ""),
        }
    except Exception:
        demo = smart_demo_evaluate(test_prompt, "", persona, lang, [], "", "")
        return {
            "mode": "demo",
            "score": demo["score"],
            "tip": demo["feedback"],
            "upgradedPrompt": demo["proPrompt"],
        }


class HumaHandler(BaseHTTPRequestHandler):
    def send_json(self, code, data):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = self.path.split("?", 1)[0]
        if path == "/api/status":
            key, _, _, _ = get_api_settings()
            self.send_json(200, {
                "ok": True,
                "liveAiReady": bool(key),
            })
            return

        rel = "index.html" if path == "/" else path.lstrip("/")
        target = (PUBLIC_DIR / rel).resolve()
        if not str(target).startswith(str(PUBLIC_DIR)) or not target.is_file():
            target = PUBLIC_DIR / "index.html"

        mime, _ = mimetypes.guess_type(str(target))
        if target.name == "manifest.json":
            ctype = "application/manifest+json; charset=utf-8"
        elif mime and (mime.startswith("text/") or mime in ("application/javascript", "application/json")):
            ctype = f"{mime}; charset=utf-8"
        else:
            ctype = mime or "application/octet-stream"
        content = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)

    def do_POST(self):
        path = self.path.split("?", 1)[0]
        length = int(self.headers.get("Content-Length", "0"))
        if length > MAX_BODY_BYTES:
            self.send_json(413, {"error": "Payload too large"})
            return
        raw = self.rfile.read(length) if length > 0 else b"{}"
        try:
            payload = json.loads(raw.decode("utf-8"))
        except Exception:
            self.send_json(400, {"error": "Invalid JSON"})
            return

        client_ip = self.headers.get("X-Forwarded-For", self.client_address[0]).split(",")[0].strip()
        allow_live = check_rate_allow(client_ip)

        if path == "/api/coach":
            self.send_json(200, run_coach_pipeline(payload, allow_live=allow_live))
        elif path == "/api/quick-ai":
            self.send_json(200, run_quick_ai(payload, allow_live=allow_live))
        elif path == "/api/ask-glossary":
            self.send_json(200, run_ask_glossary(payload, allow_live=allow_live))
        elif path == "/api/generate-unit":
            self.send_json(200, run_generate_unit(payload, allow_live=allow_live))
        else:
            self.send_json(404, {"error": "Not found"})

    def log_message(self, format, *args):
        print(f"[HUMA] {self.address_string()} - {format % args}")


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "3000"))
    server = ThreadingHTTPServer(("127.0.0.1", port), HumaHandler)
    print(f"HUMA server running at http://localhost:{port}")
    server.serve_forever()
