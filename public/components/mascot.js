// Original HUMA Mascot ("Humi" - animated blue/emerald spark-bot), Treasure Chest SVG, Web Audio chimes & Confetti

let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx && typeof window !== 'undefined') {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  return audioCtx;
}

export function playSound(type, enabled = true) {
  if (!enabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;
    const playTone = (freq, start, dur, gainVal = 0.08, wave = 'sine') => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(gainVal, now + start);
      gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur);
    };

    if (type === 'tap') {
      playTone(540, 0, 0.06, 0.04, 'sine');
    } else if (type === 'correct') {
      playTone(523.25, 0, 0.12, 0.08, 'triangle');
      playTone(659.25, 0.08, 0.16, 0.08, 'triangle');
    } else if (type === 'wrong') {
      playTone(260, 0, 0.14, 0.07, 'sawtooth');
      playTone(210, 0.11, 0.18, 0.06, 'sawtooth');
    } else if (type === 'complete') {
      playTone(523.25, 0, 0.12, 0.08, 'triangle');
      playTone(659.25, 0.09, 0.12, 0.08, 'triangle');
      playTone(783.99, 0.18, 0.14, 0.08, 'triangle');
      playTone(1046.5, 0.27, 0.26, 0.09, 'triangle');
    }
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}

export function launchConfetti() {
  try {
    const canvas = document.createElement('canvas');
    canvas.className = 'confetti-canvas';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    const colors = ['#2563EB', '#0EA5E9', '#10B981', '#34D399', '#F59E0B', '#38BDF8'];
    const pieces = Array.from({ length: 70 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.35,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 12 - 4,
      size: 6 + Math.random() * 7,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    const tick = () => {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.36;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, 1 - frame / 95);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
      if (frame < 95) {
        requestAnimationFrame(tick);
      } else {
        canvas.remove();
      }
    };
    requestAnimationFrame(tick);
  } catch {
    // Non-fatal
  }
}

let humiSvgSeq = 0;

/**
 * Renders original Humi companion mascot SVG with rich CSS keyframe animations.
 * mood: 'happy' | 'wave' | 'teach' | 'thinking' | 'celebrate' | 'oops'
 */
export function renderHumi(mood = 'happy', size = 64) {
  const uid = ++humiSvgSeq;
  const gBody = `humiGrad_${uid}`;
  const gGlow = `humiGlow_${uid}`;

  let eyes = '';
  let mouth = '';
  let extra = '';
  let arm = '';

  if (mood === 'celebrate') {
    eyes = `
      <path d="M35 53 Q40 46 45 53" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M55 53 Q60 46 65 53" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
    `;
    mouth = `<path d="M41 61 Q50 72 59 61" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>`;
    arm = `<g class="humi-arm"><path d="M77 56 Q89 43 85 33" fill="none" stroke="#0EA5E9" stroke-width="7" stroke-linecap="round"/><circle cx="85" cy="32" r="4.8" fill="#10B981"/></g>`;
    extra = `
      <g class="humi-sparkle">
        <path d="M13 28 L16.5 21 L20 28 L27 31.5 L20 35 L16.5 42 L13 35 L6 31.5 Z" fill="#F59E0B"/>
        <circle cx="88" cy="20" r="3.6" fill="#34D399"/>
      </g>
    `;
  } else if (mood === 'wave') {
    eyes = `
      <circle cx="40" cy="52" r="4.3" fill="#FFFFFF"/>
      <circle cx="60" cy="52" r="4.3" fill="#FFFFFF"/>
      <circle cx="41.5" cy="50.5" r="1.4" fill="#0F172A"/>
      <circle cx="61.5" cy="50.5" r="1.4" fill="#0F172A"/>
    `;
    mouth = `<path d="M42 62 Q50 69 58 62" fill="none" stroke="#FFFFFF" stroke-width="3.3" stroke-linecap="round"/>`;
    arm = `<g class="humi-arm"><path d="M78 58 Q91 45 88 33" fill="none" stroke="#0EA5E9" stroke-width="7" stroke-linecap="round"/><circle cx="88" cy="32" r="5" fill="#10B981"/></g>`;
    extra = `<circle cx="15" cy="34" r="3" fill="#38BDF8" class="humi-sparkle"/>`;
  } else if (mood === 'teach') {
    eyes = `
      <circle cx="40" cy="51" r="4.2" fill="#FFFFFF"/>
      <circle cx="60" cy="51" r="4.2" fill="#FFFFFF"/>
      <circle cx="41.4" cy="50" r="1.4" fill="#0F172A"/>
      <circle cx="61.4" cy="50" r="1.4" fill="#0F172A"/>
    `;
    mouth = `<path d="M43 62 Q50 67 57 62" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>`;
    extra = `
      <g class="humi-sparkle">
        <rect x="74" y="56" width="18" height="20" rx="4" fill="#FFFFFF" stroke="#2563EB" stroke-width="2.4"/>
        <line x1="78" y1="62" x2="88" y2="62" stroke="#10B981" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="78" y1="68" x2="86" y2="68" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round"/>
      </g>
    `;
  } else if (mood === 'thinking') {
    eyes = `
      <circle cx="40" cy="51" r="4.2" fill="#FFFFFF"/>
      <circle cx="60" cy="49" r="3.4" fill="#FFFFFF"/>
      <line x1="55" y1="42" x2="66" y2="41" stroke="#BAE6FD" stroke-width="2.6" stroke-linecap="round"/>
    `;
    mouth = `<line x1="45" y1="64" x2="55" y2="62" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>`;
    extra = `
      <g class="humi-dots">
        <circle cx="81" cy="30" r="3" fill="#38BDF8"/>
        <circle cx="88" cy="21" r="4" fill="#10B981"/>
        <circle cx="92" cy="12" r="2.4" fill="#2563EB"/>
      </g>
    `;
  } else if (mood === 'oops') {
    eyes = `
      <path d="M36 48 L44 55 M44 48 L36 55" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M56 48 L64 55 M64 48 L56 55" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>
    `;
    mouth = `<circle cx="50" cy="65" r="4.5" fill="none" stroke="#FFFFFF" stroke-width="3"/>`;
  } else {
    eyes = `
      <circle cx="40" cy="52" r="4.3" fill="#FFFFFF"/>
      <circle cx="60" cy="52" r="4.3" fill="#FFFFFF"/>
      <circle cx="41.5" cy="50.5" r="1.4" fill="#0F172A"/>
      <circle cx="61.5" cy="50.5" r="1.4" fill="#0F172A"/>
    `;
    mouth = `<path d="M43 62 Q50 68 57 62" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>`;
  }

  return `
    <svg class="humi-svg humi-anim-${mood}" width="${size}" height="${size}" viewBox="0 0 100 100" aria-label="Humi Mascot" role="img">
      <defs>
        <linearGradient id="${gBody}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2563EB"/>
          <stop offset="55%" stop-color="#0EA5E9"/>
          <stop offset="100%" stop-color="#10B981"/>
        </linearGradient>
        <radialGradient id="${gGlow}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#10B981" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#2563EB" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <g class="humi-float">
        <circle cx="50" cy="54" r="42" fill="url(#${gGlow})"/>
        ${arm}
        <g class="humi-crest">
          <path d="M50 24 C50 14, 62 10, 66 17 C60 22, 54 23, 50 24 Z" fill="#10B981"/>
          <path d="M50 25 C46 16, 36 14, 34 20 C39 24, 45 25, 50 25 Z" fill="#38BDF8"/>
        </g>
        <rect x="20" y="26" width="60" height="56" rx="26" fill="url(#${gBody})"/>
        <rect x="27" y="37" width="46" height="36" rx="18" fill="#0F172A" fill-opacity="0.24"/>
        <circle cx="33" cy="60" r="3.5" fill="#6EE7B7" opacity="0.55"/>
        <circle cx="67" cy="60" r="3.5" fill="#6EE7B7" opacity="0.55"/>
        <g class="humi-eyes">${eyes}</g>
        ${mouth}
        ${extra}
      </g>
    </svg>
  `;
}

export function renderChestSvg(opened = false, size = 56) {
  if (opened) {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="10" y="28" width="44" height="24" rx="7" fill="#10B981" stroke="#047857" stroke-width="2.5"/>
        <path d="M10 28 L16 14 L48 14 L54 28 Z" fill="#34D399" stroke="#047857" stroke-width="2.5"/>
        <circle cx="32" cy="22" r="5" fill="#FBBF24"/>
        <path d="M22 10 L24 5 L26 10 M40 10 L42 5 L44 10" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    `;
  }
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect x="10" y="26" width="44" height="26" rx="8" fill="#2563EB" stroke="#1E40AF" stroke-width="2.5"/>
      <path d="M10 28 C10 18, 54 18, 54 28 Z" fill="#0EA5E9" stroke="#1E40AF" stroke-width="2.5"/>
      <rect x="26" y="24" width="12" height="12" rx="3" fill="#FBBF24" stroke="#B45309" stroke-width="2"/>
      <circle cx="32" cy="30" r="2" fill="#78350F"/>
    </svg>
  `;
}

export function renderBadgeIcon(iconType, size = 24) {
  const icons = {
    spark: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2Z"/></svg>`,
    book: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    pen: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
    trophy: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    shield: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    globe: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
  };
  return icons[iconType] || icons.spark;
}
