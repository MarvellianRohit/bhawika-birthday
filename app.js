/* ==========================================================================
   Bhawika's Birthday Keepsake — Interactive Logic & Modern Web Patterns
   ========================================================================== */

const STORAGE_KEYS = {
  theme: 'bhawika_birthday_theme_v1',
  vouchers: 'bhawika_birthday_vouchers_v1',
  keepsake: 'bhawika_birthday_keepsake_v2',
  unlocked: 'bhawika_birthday_unlocked_v1',
};

const DEFAULT_KEEPSAKE = {
  subtitle:
    'You make every ordinary day feel effortless and bright. Happy birthday to my favorite person in the world.',
  letter:
    'Every day with you feels like my favorite kind of luck—from your quiet morning smiles to the way you light up every room we walk into. May this year wrap you in everything gentle and joyful, and I cannot wait to celebrate every single moment beside you.',
  signature: 'Forever Yours',
};

const DATE_VOUCHERS = [
  {
    id: 'voucher-morning',
    category: 'Morning Treat',
    title: 'Coffee & Pastry in Bed',
    description:
      'Sleep in as long as you want—I will bring your favorite warm drink and breakfast straight to you.',
    tint: 'blush',
  },
  {
    id: 'voucher-drive',
    category: 'Golden Hour',
    title: 'Sunset Drive + Your Playlist',
    description:
      'Windows down, nowhere to rush, and 100% aux-cord control for the entire evening.',
    tint: 'buttercream',
  },
  {
    id: 'voucher-movie',
    category: 'Cozy Night',
    title: 'Blanket Fort & Comfort Food',
    description:
      'Your top comfort movie, fairy lights, and takeout from whichever place you crave—zero vetoes.',
    tint: 'sage',
  },
  {
    id: 'voucher-bookstore',
    category: 'Sweet Escape',
    title: 'Bookstore & Gelato Date',
    description:
      'Pick any book or little keepsake you have had your eye on, followed by unhurried dessert.',
    tint: 'lavender',
  },
  {
    id: 'voucher-yes-day',
    category: 'All Yours',
    title: 'A Full Day of Your Choice',
    description:
      'Morning to midnight, every plan, snack, and spontaneous detour is completely your call.',
    tint: 'blush',
  },
  {
    id: 'voucher-surprise',
    category: 'Always',
    title: 'Surprise Date Night',
    description:
      'Dress up (or stay cozy)—just say the word and I will plan a secret evening out for the two of us.',
    tint: 'buttercream',
  },
];

const WISH_JAR_BLESSINGS = [
  'May your coffee always be warm, your playlists always match the sunset, and your heart always feel right at home.',
  'May every bold risk you take this year turn into a story you tell with a huge smile.',
  'May quiet Sunday mornings bring you deep peace, and busy weeks still leave room for spontaneous joy.',
  'May you always stay surrounded by people who celebrate your light as loudly as you celebrate theirs.',
  'May unexpected good news find your inbox on an ordinary Tuesday afternoon.',
  'May your creative sparks never run dry and every new dream feel lighter to carry.',
  'May golden-hour walks, warm rain, and late-night conversations always find you at just the right moment.',
  'May you feel deeply proud of how far you have come—and thrilled for everything still unfolding.',
  'May laughter echo in every room you step into, starting right from today.',
  'May this next trip around the sun be your softest, brightest, and happiest one yet.',
];

const POLAROID_MOMENTS = [
  {
    id: 'morning-sun',
    tag: 'Morning Ritual',
    caption: 'Warm Sunlit Mornings',
    subtitle: 'Slow starts & golden light',
    story:
      'There is something unmistakable about the calm energy you bring—like the first quiet hour of morning sunlight streaming across a clean desk with a warm cup nearby.',
    artSvg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#FDF3E7"/>
      <circle cx="290" cy="82" r="54" fill="#F8D89B" opacity="0.85"/>
      <circle cx="290" cy="82" r="78" fill="#FBE8C2" opacity="0.45"/>
      <path d="M0 220 Q120 185 240 212 T400 198 L400 300 L0 300 Z" fill="#EBD7C3"/>
      <rect x="135" y="155" width="110" height="72" rx="18" fill="#FFFFFF" stroke="#C8A98E" stroke-width="4"/>
      <path d="M245 172 C272 172 272 206 245 206" fill="none" stroke="#C8A98E" stroke-width="5"/>
      <ellipse cx="190" cy="155" rx="52" ry="11" fill="#D4A67C"/>
      <path d="M168 128 Q160 112 170 98 M192 124 Q184 106 195 92 M214 130 Q206 114 216 100" fill="none" stroke="#C85A63" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
    </svg>`,
  },
  {
    id: 'botanical-bloom',
    tag: 'Gentle Grace',
    caption: 'Always in Full Bloom',
    subtitle: 'Soft petals & kind words',
    story:
      'You notice the small details everyone else rushes past—remembering birthdays, checking in softly, and making people feel genuinely seen.',
    artSvg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#EFF5F0"/>
      <path d="M198 275 C195 200 205 150 202 105" fill="none" stroke="#537A62" stroke-width="5" stroke-linecap="round"/>
      <path d="M200 210 C150 195 135 160 175 155 C198 165 202 188 200 210 Z" fill="#89AD93"/>
      <path d="M201 182 C248 168 265 135 225 130 C205 140 200 164 201 182 Z" fill="#70987D"/>
      <g transform="translate(202 95)">
        <circle cx="0" cy="-28" r="24" fill="#F4B6BD"/>
        <circle cx="27" cy="-9" r="24" fill="#F7C7CC"/>
        <circle cx="17" cy="23" r="24" fill="#F4B6BD"/>
        <circle cx="-17" cy="23" r="24" fill="#F7C7CC"/>
        <circle cx="-27" cy="-9" r="24" fill="#F4B6BD"/>
        <circle cx="0" cy="0" r="16" fill="#F5CE7A"/>
      </g>
      <circle cx="88" cy="74" r="7" fill="#D9A35B" opacity="0.5"/>
      <circle cx="322" cy="112" r="9" fill="#E397A0" opacity="0.45"/>
    </svg>`,
  },
  {
    id: 'golden-hour',
    tag: 'Best Vibes',
    caption: 'Golden Hour Conversations',
    subtitle: 'Unfiltered laughter & ease',
    story:
      'Every time we talk, five minutes turns into hours without either of us checking the clock. Being around you makes even the simplest evening feel golden.',
    artSvg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FCE8DF"/>
          <stop offset="100%" stop-color="#FBE5BA"/>
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#sky)"/>
      <circle cx="200" cy="168" r="64" fill="#FFF3D1"/>
      <path d="M0 198 Q100 165 215 196 T400 185 L400 300 L0 300 Z" fill="#E7C2B2"/>
      <path d="M0 228 Q130 202 260 228 T400 222 L400 300 L0 300 Z" fill="#D49B8C"/>
      <circle cx="96" cy="74" r="4" fill="#C85A63" opacity="0.5"/>
      <circle cx="312" cy="64" r="5" fill="#C85A63" opacity="0.4"/>
    </svg>`,
  },
  {
    id: 'cozy-chapters',
    tag: 'Dreamer',
    caption: 'Curious Mind & Big Heart',
    subtitle: 'Stories worth keeping',
    story:
      'Whether you are chasing a new creative project or diving into a new passion, your curiosity makes everything around you feel alive.',
    artSvg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#F8F1F4"/>
      <rect x="85" y="168" width="230" height="34" rx="8" fill="#E8BDC4" stroke="#B77B84" stroke-width="3"/>
      <rect x="102" y="132" width="196" height="34" rx="8" fill="#F7E1B5" stroke="#C59F59" stroke-width="3"/>
      <rect x="122" y="96" width="156" height="34" rx="8" fill="#C6DEC9" stroke="#6E9476" stroke-width="3"/>
      <path d="M265 132 L265 154 L274 146 L283 154 L283 132" fill="#A63F48"/>
      <circle cx="88" cy="74" r="8" fill="#F5CE7A" opacity="0.7"/>
      <circle cx="322" cy="84" r="6" fill="#D58A94" opacity="0.6"/>
    </svg>`,
  },
  {
    id: 'starry-wishes',
    tag: 'Looking Ahead',
    caption: 'Wishes in the Pastel Sky',
    subtitle: 'Bright horizons ahead',
    story:
      'Here is to every milestone, celebration, and quiet victory waiting for you in the year ahead. I will always be cheering the loudest for you.',
    artSvg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#F1ECF8"/>
      <circle cx="110" cy="85" r="28" fill="#FFF8E2"/>
      <circle cx="122" cy="80" r="24" fill="#F1ECF8"/>
      <path d="M250 75 L256 92 L273 98 L256 104 L250 121 L244 104 L227 98 L244 92 Z" fill="#E5B95C"/>
      <path d="M308 135 L312 146 L323 150 L312 154 L308 165 L304 154 L293 150 L304 146 Z" fill="#C85A63" opacity="0.75"/>
      <path d="M168 158 L172 169 L183 173 L172 177 L168 188 L164 177 L153 173 L164 169 Z" fill="#70987D" opacity="0.8"/>
      <path d="M0 232 Q115 202 225 228 T400 215 L400 300 L0 300 Z" fill="#DFD4EC"/>
    </svg>`,
  },
  {
    id: 'sweet-toast',
    tag: 'Today',
    caption: 'A Toast to You, Bhawika',
    subtitle: 'Celebrate every bit of today',
    story:
      'Whether we are dressed up for dinner or curled up laughing over takeout, every moment with you is my favorite place to be.',
    artSvg: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#FCF0EC"/>
      <circle cx="135" cy="115" r="36" fill="#F5B3BA" stroke="#C8757E" stroke-width="3"/>
      <circle cx="205" cy="88" r="38" fill="#F9DF9F" stroke="#CAA354" stroke-width="3"/>
      <circle cx="268" cy="122" r="34" fill="#C7DEC9" stroke="#749B7B" stroke-width="3"/>
      <path d="M135 151 Q145 200 172 255 M205 126 Q205 190 198 255 M268 156 Q252 205 224 255" fill="none" stroke="#8C746A" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="90" cy="70" r="5" fill="#C85A63" opacity="0.5"/>
      <circle cx="322" cy="74" r="6" fill="#E5B95C" opacity="0.7"/>
    </svg>`,
  },
];

/* ==========================================================================
   Utility Helpers
   ========================================================================== */

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const announcer = document.getElementById('live-announcer');
function announce(message) {
  if (!announcer) return;
  announcer.textContent = '';
  requestAnimationFrame(() => {
    announcer.textContent = message;
  });
}

function parseStaticSvg(svgString) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgString, 'image/svg+xml');
  return document.importNode(doc.documentElement, true);
}

/* ==========================================================================
   Top-Layer Dialog Exit Animation Helper (Modern Web Guidance)
   ========================================================================== */

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

async function closeTopLayerDialog(dialog) {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 400)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

function wireDialogLightDismissAndExit(dialog) {
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeTopLayerDialog(dialog);
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (event) => {
      pressedOutside = isOutside(event);
    });
    dialog.addEventListener('pointerup', (event) => {
      if (pressedOutside && isOutside(event)) {
        closeTopLayerDialog(dialog);
      }
    });
  }
}

/* ==========================================================================
   1. Light-Toned Theme Switcher
   ========================================================================== */

const themeButtons = document.querySelectorAll('[data-theme-choice]');

function applyTheme(themeName) {
  const valid = ['linen', 'blossom', 'sage'].includes(themeName) ? themeName : 'linen';
  document.documentElement.setAttribute('data-theme', valid);
  themeButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.themeChoice === valid));
  });
  try {
    localStorage.setItem(STORAGE_KEYS.theme, valid);
  } catch {
    // Ignore storage unavailability
  }
}

try {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  if (savedTheme) applyTheme(savedTheme);
} catch {
  // Ignore
}

themeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    applyTheme(btn.dataset.themeChoice);
    announce(`Switched to ${btn.textContent.trim()} theme.`);
  });
});

/* ==========================================================================
   2. Pastel Confetti Celebration Canvas
   ========================================================================== */

const canvas = document.getElementById('celebration-canvas');
const ctx = canvas.getContext('2d');
let confettiParticles = [];
let confettiFrameId = null;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const CONFETTI_COLORS = ['#E27A84', '#E8BD68', '#8BB59A', '#C9B3E0', '#F4B6A6', '#FAF0D7'];

function launchConfetti(count = 75) {
  if (prefersReducedMotion()) {
    announce('Birthday celebration confetti triggered.');
    return;
  }

  const width = window.innerWidth;
  const height = window.innerHeight;

  for (let i = 0; i < count; i++) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
    const speed = 5 + Math.random() * 8;
    confettiParticles.push({
      x: width * (0.2 + Math.random() * 0.6),
      y: height * 0.35 + (Math.random() - 0.5) * 80,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      size: 6 + Math.random() * 6,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.22,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      alpha: 1,
      shape: i % 3 === 0 ? 'circle' : 'ribbon',
    });
  }

  if (!confettiFrameId) {
    confettiFrameId = requestAnimationFrame(stepConfetti);
  }
}

function stepConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  confettiParticles = confettiParticles.filter((p) => p.alpha > 0.02 && p.y < window.innerHeight + 40);

  for (const p of confettiParticles) {
    p.vy += 0.16;
    p.vx *= 0.992;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.spin;
    if (p.y > window.innerHeight * 0.72) {
      p.alpha -= 0.02;
    }

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;

    if (p.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
    }
    ctx.restore();
  }

  if (confettiParticles.length > 0) {
    confettiFrameId = requestAnimationFrame(stepConfetti);
  } else {
    confettiFrameId = null;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

document.getElementById('confetti-btn').addEventListener('click', () => {
  launchConfetti(85);
});

/* ==========================================================================
   3. Gentle Web Audio Music Box ("Happy Birthday")
   ========================================================================== */

const musicToggleBtn = document.getElementById('music-toggle');
let audioCtx = null;
let musicPlaying = false;
let musicTimerId = null;
let noteIndex = 0;

// Happy Birthday notes (frequency Hz, beats)
const BIRTHDAY_MELODY = [
  [392.0, 0.75], [392.0, 0.25], [440.0, 1], [392.0, 1], [523.25, 1], [493.88, 2],
  [392.0, 0.75], [392.0, 0.25], [440.0, 1], [392.0, 1], [587.33, 1], [523.25, 2],
  [392.0, 0.75], [392.0, 0.25], [783.99, 1], [659.25, 1], [523.25, 1], [493.88, 1], [440.0, 1.5],
  [698.46, 0.75], [698.46, 0.25], [659.25, 1], [523.25, 1], [587.33, 1], [523.25, 2.2],
];

function ensureAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playCelestaNote(freq, durationSec = 0.6) {
  const ctxAudio = ensureAudioContext();
  if (!ctxAudio) return;

  const now = ctxAudio.currentTime;
  const osc = ctxAudio.createOscillator();
  const harmonic = ctxAudio.createOscillator();
  const gain = ctxAudio.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  harmonic.type = 'triangle';
  harmonic.frequency.setValueAtTime(freq * 2, now);

  const harmonicGain = ctxAudio.createGain();
  harmonicGain.gain.setValueAtTime(0.08, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.11, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);

  osc.connect(gain);
  harmonic.connect(harmonicGain);
  harmonicGain.connect(gain);
  gain.connect(ctxAudio.destination);

  osc.start(now);
  harmonic.start(now);
  osc.stop(now + durationSec + 0.05);
  harmonic.stop(now + durationSec + 0.05);
}

function scheduleNextMelodyNote() {
  if (!musicPlaying) return;
  const [freq, beats] = BIRTHDAY_MELODY[noteIndex];
  const stepMs = beats * 420;
  playCelestaNote(freq, Math.max(0.45, stepMs / 1000));
  noteIndex = (noteIndex + 1) % BIRTHDAY_MELODY.length;
  musicTimerId = setTimeout(scheduleNextMelodyNote, stepMs);
}

function stopMusicBox() {
  musicPlaying = false;
  clearTimeout(musicTimerId);
  musicTimerId = null;
  musicToggleBtn.setAttribute('aria-pressed', 'false');
  musicToggleBtn.querySelector('.btn-label').textContent = 'Chime';
}

musicToggleBtn.addEventListener('click', () => {
  if (musicPlaying) {
    stopMusicBox();
    announce('Music box chime paused.');
  } else {
    ensureAudioContext();
    musicPlaying = true;
    noteIndex = 0;
    musicToggleBtn.setAttribute('aria-pressed', 'true');
    musicToggleBtn.querySelector('.btn-label').textContent = 'Pause';
    scheduleNextMelodyNote();
    announce('Playing gentle birthday music box chime.');
  }
});

/* ==========================================================================
   4. Wax-Sealed Birthday Letter
   ========================================================================== */

const envelopeCard = document.getElementById('envelope-card');
const letterPaper = document.getElementById('letter-paper');
const waxSealBtn = document.getElementById('wax-seal-btn');
const toggleLetterBtn = document.getElementById('toggle-letter-btn');
let envelopeOpenedOnce = false;

function setEnvelopeOpen(isOpen) {
  envelopeCard.setAttribute('data-open', String(isOpen));
  waxSealBtn.setAttribute('aria-expanded', String(isOpen));
  letterPaper.setAttribute('aria-hidden', String(!isOpen));
  toggleLetterBtn.textContent = isOpen ? 'Fold Letter Back' : 'Unseal Envelope';

  if (isOpen) {
    if (!envelopeOpenedOnce) {
      envelopeOpenedOnce = true;
      launchConfetti(40);
      playCelestaNote(523.25, 0.7);
    }
    announce('Birthday letter opened.');
  } else {
    announce('Birthday letter folded back into the envelope.');
  }
}

waxSealBtn.addEventListener('click', () => setEnvelopeOpen(true));
toggleLetterBtn.addEventListener('click', () => {
  const currentlyOpen = envelopeCard.getAttribute('data-open') === 'true';
  setEnvelopeOpen(!currentlyOpen);
});

/* ==========================================================================
   5. Interactive Birthday Cake & Candle Blowing
   ========================================================================== */

const candleButtons = [...document.querySelectorAll('.candle-btn')];
const cakeStatusText = document.getElementById('cake-status-text');
const wishesCountDisplay = document.getElementById('wishes-count-display');
const blowAllBtn = document.getElementById('blow-all-btn');
const micBlowBtn = document.getElementById('mic-blow-btn');
const relightBtn = document.getElementById('relight-btn');
const wishRevealedCard = document.getElementById('wish-revealed-card');

let micStream = null;
let micMonitorId = null;

function stopMicMonitoring() {
  cancelAnimationFrame(micMonitorId);
  micMonitorId = null;
  if (micStream) {
    micStream.getTracks().forEach((track) => track.stop());
    micStream = null;
  }
  micBlowBtn.setAttribute('aria-pressed', 'false');
  micBlowBtn.textContent = 'Use Mic to Blow';
}

function updateCakeUI() {
  const litCount = candleButtons.filter((btn) => btn.getAttribute('data-lit') !== 'false').length;
  wishesCountDisplay.textContent = String(litCount);

  if (litCount === 0) {
    cakeStatusText.textContent = 'All 5 candles blown out — Happy Birthday, Bhawika!';
    wishRevealedCard.hidden = false;
    relightBtn.hidden = false;
    blowAllBtn.hidden = true;
    stopMicMonitoring();
  } else {
    cakeStatusText.textContent = `${litCount} of 5 candles glowing brightly`;
    wishRevealedCard.hidden = true;
    relightBtn.hidden = true;
    blowAllBtn.hidden = false;
  }
}

function extinguishCandle(btn) {
  if (btn.getAttribute('data-lit') === 'false') return false;
  btn.setAttribute('data-lit', 'false');
  btn.setAttribute('aria-pressed', 'true');

  const remaining = candleButtons.filter((c) => c.getAttribute('data-lit') !== 'false').length;
  updateCakeUI();

  if (remaining === 0) {
    launchConfetti(105);
    playCelestaNote(659.25, 0.9);
    setTimeout(() => playCelestaNote(783.99, 1.1), 160);
    announce('All five birthday candles blown out! Birthday wish unlocked.');
  } else {
    playCelestaNote(523.25 + (5 - remaining) * 40, 0.35);
    announce(`Candle extinguished. ${remaining} candles still glowing.`);
  }
  return true;
}

candleButtons.forEach((btn) => {
  btn.setAttribute('data-lit', 'true');
  btn.addEventListener('click', () => {
    extinguishCandle(btn);
  });
});

blowAllBtn.addEventListener('click', () => {
  const lit = candleButtons.filter((btn) => btn.getAttribute('data-lit') !== 'false');
  if (prefersReducedMotion()) {
    lit.forEach((btn) => extinguishCandle(btn));
    return;
  }
  lit.forEach((btn, idx) => {
    setTimeout(() => extinguishCandle(btn), idx * 110);
  });
});

relightBtn.addEventListener('click', () => {
  candleButtons.forEach((btn) => {
    btn.setAttribute('data-lit', 'true');
    btn.setAttribute('aria-pressed', 'false');
  });
  updateCakeUI();
  announce('All five birthday candles relit.');
});

micBlowBtn.addEventListener('click', async () => {
  if (micStream) {
    stopMicMonitoring();
    announce('Microphone candle blowing stopped.');
    return;
  }

  if (!navigator.mediaDevices?.getUserMedia) {
    cakeStatusText.textContent = 'Microphone is unavailable here—tap any candle to blow it out!';
    return;
  }

  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ctxAudio = ensureAudioContext();
    if (!ctxAudio) return;

    const source = ctxAudio.createMediaStreamSource(micStream);
    const analyser = ctxAudio.createAnalyser();
    analyser.fftSize = 512;
    source.connect(analyser);

    const data = new Uint8Array(analyser.frequencyBinCount);
    micBlowBtn.setAttribute('aria-pressed', 'true');
    micBlowBtn.textContent = 'Listening… Blow Gently';
    announce('Microphone listening. Blow gently toward your mic to extinguish candles.');

    let lastBlowTime = 0;

    const checkBlow = () => {
      if (!micStream) return;
      analyser.getByteFrequencyData(data);
      const average = data.reduce((sum, val) => sum + val, 0) / data.length;
      const now = performance.now();

      if (average > 36 && now - lastBlowTime > 260) {
        lastBlowTime = now;
        const nextLit = candleButtons.find((btn) => btn.getAttribute('data-lit') !== 'false');
        if (nextLit) extinguishCandle(nextLit);
      }

      if (candleButtons.some((btn) => btn.getAttribute('data-lit') !== 'false')) {
        micMonitorId = requestAnimationFrame(checkBlow);
      } else {
        stopMicMonitoring();
      }
    };

    micMonitorId = requestAnimationFrame(checkBlow);
  } catch {
    stopMicMonitoring();
    cakeStatusText.textContent = 'Mic permission declined—you can tap any candle or click Blow Out All.';
  }
});

/* ==========================================================================
   6. Polaroid Moments Grid & Native Modal Dialog
   ========================================================================== */

const polaroidGrid = document.getElementById('polaroid-grid');
const momentDialog = document.getElementById('moment-dialog');
const momentDialogTag = document.getElementById('moment-dialog-tag');
const momentDialogArt = document.getElementById('moment-dialog-art');
const momentDialogTitle = document.getElementById('moment-dialog-title');
const momentDialogStory = document.getElementById('moment-dialog-story');
const closeMomentDialogBtn = document.getElementById('close-moment-dialog');
const prevMomentBtn = document.getElementById('prev-moment-btn');
const nextMomentBtn = document.getElementById('next-moment-btn');

let activeMomentIndex = 0;

function renderPolaroids() {
  const fragment = document.createDocumentFragment();

  POLAROID_MOMENTS.forEach((moment, index) => {
    const li = document.createElement('li');
    li.className = 'polaroid-item reveal-on-scroll';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'polaroid-card-btn';
    btn.setAttribute('aria-label', `Open keepsake memory: ${moment.caption}`);

    const artWrap = document.createElement('span');
    artWrap.className = 'polaroid-art';
    artWrap.setAttribute('aria-hidden', 'true');
    artWrap.appendChild(parseStaticSvg(moment.artSvg));

    const caption = document.createElement('span');
    caption.className = 'polaroid-caption';
    caption.textContent = moment.caption;

    const sub = document.createElement('span');
    sub.className = 'polaroid-sub';

    const subText = document.createElement('span');
    subText.textContent = moment.subtitle;

    const cta = document.createElement('span');
    cta.className = 'polaroid-read-cta';
    cta.textContent = 'Read →';

    sub.append(subText, cta);
    btn.append(artWrap, caption, sub);
    btn.addEventListener('click', () => openMomentModal(index));

    li.appendChild(btn);
    fragment.appendChild(li);
  });

  polaroidGrid.appendChild(fragment);
}

function populateMomentModal(index) {
  activeMomentIndex = (index + POLAROID_MOMENTS.length) % POLAROID_MOMENTS.length;
  const moment = POLAROID_MOMENTS[activeMomentIndex];
  momentDialogTag.textContent = `${moment.tag} · ${activeMomentIndex + 1} of ${POLAROID_MOMENTS.length}`;
  momentDialogTitle.textContent = moment.caption;
  momentDialogStory.textContent = moment.story;
  momentDialogArt.replaceChildren(parseStaticSvg(moment.artSvg));
}

function openMomentModal(index) {
  populateMomentModal(index);
  momentDialog.showModal();
}

renderPolaroids();
wireDialogLightDismissAndExit(momentDialog);

closeMomentDialogBtn.addEventListener('click', () => closeTopLayerDialog(momentDialog));
prevMomentBtn.addEventListener('click', () => populateMomentModal(activeMomentIndex - 1));
nextMomentBtn.addEventListener('click', () => populateMomentModal(activeMomentIndex + 1));

// Fallback for scroll-entry effects in browsers without scroll-driven animations
if (
  !CSS.supports('(animation-timeline: view()) and (animation-range: entry)') &&
  !prefersReducedMotion()
) {
  const cards = document.querySelectorAll('.reveal-on-scroll');
  cards.forEach((card) => {
    card.style.opacity = '0.25';
    card.style.transform = 'translateY(18px)';
    card.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12 }
  );

  cards.forEach((card) => observer.observe(card));
}

/* ==========================================================================
   7. Glowing Wish Jar
   ========================================================================== */

const wishJarBtn = document.getElementById('wish-jar-btn');
const drawWishBtn = document.getElementById('draw-wish-btn');
const drawnNoteCard = document.getElementById('drawn-note-card');
const drawnNoteTag = document.getElementById('drawn-note-tag');
const drawnNoteText = document.getElementById('drawn-note-text');
const jarProgressText = document.getElementById('jar-progress-text');

let currentBlessingIdx = 0;
const discoveredBlessings = new Set([0]);

function drawNextBlessing() {
  const unseen = WISH_JAR_BLESSINGS.map((_, idx) => idx).filter((idx) => !discoveredBlessings.has(idx));
  let nextIdx;

  if (unseen.length > 0) {
    nextIdx = unseen[Math.floor(Math.random() * unseen.length)];
  } else {
    nextIdx = (currentBlessingIdx + 1) % WISH_JAR_BLESSINGS.length;
  }

  currentBlessingIdx = nextIdx;
  discoveredBlessings.add(nextIdx);

  drawnNoteCard.classList.add('is-drawing');
  setTimeout(() => {
    drawnNoteTag.textContent = `Blessing #${nextIdx + 1}`;
    drawnNoteText.textContent = WISH_JAR_BLESSINGS[nextIdx];
    jarProgressText.textContent = `${discoveredBlessings.size} of ${WISH_JAR_BLESSINGS.length} discovered`;
    drawnNoteCard.classList.remove('is-drawing');
    playCelestaNote(587.33, 0.45);
    announce(`Blessing #${nextIdx + 1}: ${WISH_JAR_BLESSINGS[nextIdx]}`);
  }, prefersReducedMotion() ? 0 : 160);
}

wishJarBtn.addEventListener('click', drawNextBlessing);
drawWishBtn.addEventListener('click', drawNextBlessing);

/* ==========================================================================
   8. Romantic Birthday Date Vouchers & Tonight's Plan Picker
   ========================================================================== */

const vouchersGrid = document.getElementById('vouchers-grid');
const vouchersCountDisplay = document.getElementById('vouchers-count-display');
const vouchersProgressText = document.getElementById('vouchers-progress-text');
const pickDateBtn = document.getElementById('pick-date-btn');
const resetVouchersBtn = document.getElementById('reset-vouchers-btn');
const dateSpotlight = document.getElementById('date-spotlight');
const dateSpotlightText = document.getElementById('date-spotlight-text');
const vouchersFinaleCard = document.getElementById('vouchers-finale-card');

function loadRedeemedVouchers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.vouchers);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

let redeemedVouchers = loadRedeemedVouchers();
let highlightedVoucherId = null;

function saveRedeemedVouchers() {
  try {
    localStorage.setItem(STORAGE_KEYS.vouchers, JSON.stringify([...redeemedVouchers]));
  } catch {
    // Ignore storage unavailability
  }
}

function renderVouchers() {
  const redeemedCount = redeemedVouchers.size;
  const totalCount = DATE_VOUCHERS.length;

  vouchersCountDisplay.textContent = `${redeemedCount} of ${totalCount} Redeemed`;
  vouchersProgressText.textContent = `${redeemedCount} of ${totalCount} vouchers redeemed`;
  resetVouchersBtn.hidden = redeemedCount === 0;
  vouchersFinaleCard.hidden = redeemedCount < totalCount;

  const fragment = document.createDocumentFragment();

  DATE_VOUCHERS.forEach((voucher, index) => {
    const isRedeemed = redeemedVouchers.has(voucher.id);
    const isHighlighted = highlightedVoucherId === voucher.id;

    const li = document.createElement('li');
    li.className = 'voucher-card';
    li.setAttribute('data-tint', voucher.tint);
    li.setAttribute('data-redeemed', String(isRedeemed));
    li.setAttribute('data-highlighted', String(isHighlighted));

    const top = document.createElement('div');

    const header = document.createElement('div');
    header.className = 'voucher-header';

    const category = document.createElement('span');
    category.className = 'voucher-category';
    category.textContent = voucher.category;

    const num = document.createElement('span');
    num.className = 'voucher-number';
    num.textContent = `#0${index + 1}`;

    header.append(category, num);

    const title = document.createElement('h3');
    title.className = 'voucher-title';
    title.textContent = voucher.title;

    const desc = document.createElement('p');
    desc.className = 'voucher-desc';
    desc.textContent = voucher.description;

    top.append(header, title, desc);

    if (isRedeemed) {
      const stamp = document.createElement('span');
      stamp.className = 'voucher-stamp';
      stamp.textContent = 'Claimed';
      li.appendChild(stamp);
    }

    const tearLine = document.createElement('div');
    tearLine.className = 'voucher-tear-line';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'voucher-redeem-btn';
    btn.setAttribute('aria-pressed', String(isRedeemed));
    btn.textContent = isRedeemed ? 'Redeemed With Love ✓' : 'Redeem This Promise';

    btn.addEventListener('click', () => {
      if (redeemedVouchers.has(voucher.id)) {
        redeemedVouchers.delete(voucher.id);
        announce(`Unclaimed "${voucher.title}". Ready whenever you want it.`);
      } else {
        redeemedVouchers.add(voucher.id);
        launchConfetti(55);
        playCelestaNote(659.25, 0.55);
        announce(`Redeemed "${voucher.title}" for Bhawika!`);
      }
      saveRedeemedVouchers();
      renderVouchers();
    });

    tearLine.appendChild(btn);
    li.append(top, tearLine);
    fragment.appendChild(li);
  });

  vouchersGrid.replaceChildren(fragment);
}

renderVouchers();

pickDateBtn.addEventListener('click', () => {
  const pool = DATE_VOUCHERS.filter((v) => !redeemedVouchers.has(v.id));
  const candidates = pool.length > 0 ? pool : DATE_VOUCHERS;
  const withoutCurrent = candidates.filter((v) => v.id !== highlightedVoucherId);
  const pickPool = withoutCurrent.length > 0 ? withoutCurrent : candidates;
  const chosen = pickPool[Math.floor(Math.random() * pickPool.length)];

  highlightedVoucherId = chosen.id;
  dateSpotlight.hidden = false;
  dateSpotlightText.textContent = `${chosen.title} — ${chosen.description}`;
  renderVouchers();
  playCelestaNote(587.33, 0.45);
  announce(`Tonight's suggested plan: ${chosen.title}.`);
});

resetVouchersBtn.addEventListener('click', () => {
  redeemedVouchers.clear();
  highlightedVoucherId = null;
  dateSpotlight.hidden = true;
  saveRedeemedVouchers();
  renderVouchers();
  announce('All six birthday vouchers are ready to redeem again.');
});

/* ==========================================================================
   9. Personalize Keepsake Modal
   ========================================================================== */

const heroSubtitleEl = document.getElementById('hero-subtitle');
const letterBodyEl = document.getElementById('letter-body-text');
const letterSignatureEl = document.getElementById('letter-signature');

const customizeDialog = document.getElementById('customize-dialog');
const openCustomizeBtn = document.getElementById('open-customize-btn');
const closeCustomizeBtn = document.getElementById('close-customize-dialog');
const customizeForm = document.getElementById('customize-form');
const customSubtitleInput = document.getElementById('custom-subtitle');
const customLetterInput = document.getElementById('custom-letter');
const customSignatureInput = document.getElementById('custom-signature');
const resetCustomizeBtn = document.getElementById('reset-customize-btn');
const copyShareLinkBtn = document.getElementById('copy-share-link-btn');
const shareLinkStatus = document.getElementById('share-link-status');

function encodeKeepsakeHash(data) {
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeKeepsakeHash(hashValue) {
  if (!hashValue.startsWith('#note=')) return null;
  const b64 = hashValue.slice(6).replace(/-/g, '+').replace(/_/g, '/');
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

function loadKeepsake() {
  try {
    const fromHash = decodeKeepsakeHash(window.location.hash);
    if (fromHash) {
      return {
        subtitle: String(fromHash.subtitle || DEFAULT_KEEPSAKE.subtitle),
        letter: String(fromHash.letter || DEFAULT_KEEPSAKE.letter),
        signature: String(fromHash.signature || DEFAULT_KEEPSAKE.signature),
      };
    }
  } catch {
    // Ignore malformed hash
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.keepsake);
    if (!raw) return { ...DEFAULT_KEEPSAKE };
    return { ...DEFAULT_KEEPSAKE, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_KEEPSAKE };
  }
}

function applyKeepsake(data) {
  heroSubtitleEl.textContent = data.subtitle;
  letterBodyEl.textContent = data.letter;
  letterSignatureEl.textContent = data.signature;
}

let currentKeepsake = loadKeepsake();
applyKeepsake(currentKeepsake);
wireDialogLightDismissAndExit(customizeDialog);

openCustomizeBtn.addEventListener('click', () => {
  customSubtitleInput.value = currentKeepsake.subtitle;
  customLetterInput.value = currentKeepsake.letter;
  customSignatureInput.value = currentKeepsake.signature;
  shareLinkStatus.textContent = '';
  customizeDialog.showModal();
});

closeCustomizeBtn.addEventListener('click', () => closeTopLayerDialog(customizeDialog));

function persistCurrentKeepsakeFromForm() {
  currentKeepsake = {
    subtitle: customSubtitleInput.value.trim() || DEFAULT_KEEPSAKE.subtitle,
    letter: customLetterInput.value.trim() || DEFAULT_KEEPSAKE.letter,
    signature: customSignatureInput.value.trim() || DEFAULT_KEEPSAKE.signature,
  };
  applyKeepsake(currentKeepsake);
  try {
    localStorage.setItem(STORAGE_KEYS.keepsake, JSON.stringify(currentKeepsake));
  } catch {
    // Ignore
  }
  return currentKeepsake;
}

customizeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  persistCurrentKeepsakeFromForm();
  closeTopLayerDialog(customizeDialog);
  announce('Birthday keepsake text updated.');
});

copyShareLinkBtn.addEventListener('click', async () => {
  const data = persistCurrentKeepsakeFromForm();
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  const shareUrl = `${baseUrl}#note=${encodeKeepsakeHash(data)}`;
  try {
    window.history.replaceState(null, '', `#note=${encodeKeepsakeHash(data)}`);
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(shareUrl);
      shareLinkStatus.textContent = 'Personalized link copied! Ready to send to Bhawika.';
      announce('Personalized birthday link copied to clipboard.');
    } else {
      shareLinkStatus.textContent = 'Link updated in your address bar — copy and send!';
    }
  } catch {
    shareLinkStatus.textContent = 'Link updated in your address bar — copy and send!';
  }
});

resetCustomizeBtn.addEventListener('click', () => {
  currentKeepsake = { ...DEFAULT_KEEPSAKE };
  customSubtitleInput.value = currentKeepsake.subtitle;
  customLetterInput.value = currentKeepsake.letter;
  customSignatureInput.value = currentKeepsake.signature;
  applyKeepsake(currentKeepsake);
  shareLinkStatus.textContent = 'Restored default keepsake wording.';
  if (window.location.hash.startsWith('#note=')) {
    window.history.replaceState(null, '', window.location.pathname);
  }
  try {
    localStorage.removeItem(STORAGE_KEYS.keepsake);
  } catch {
    // Ignore
  }
  announce('Restored default birthday keepsake wording.');
});

/* ==========================================================================
   10. Passcode Home Gate ("13-12-05")
   ========================================================================== */

const TARGET_BIRTHDAY_DIGITS = '131205';
const passcodeGate = document.getElementById('passcode-gate');
const gateCard = document.getElementById('gate-card');
const passcodeForm = document.getElementById('passcode-form');
const passcodeInput = document.getElementById('birthday-passcode');
const passcodeError = document.getElementById('passcode-error');
const appShell = document.getElementById('app-shell');
const heroTitleEl = document.getElementById('hero-title');
const lockKeepsakeBtn = document.getElementById('lock-keepsake-btn');

function formatBirthdayDigits(rawValue) {
  const digits = rawValue.replace(/\D/g, '').slice(0, 6);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  return `${digits.slice(0, 2)}-${digits.slice(2, 4)}-${digits.slice(4)}`;
}

function revealMainExperience({ celebrate = false, moveFocus = false } = {}) {
  passcodeGate.hidden = true;
  passcodeGate.classList.remove('is-unlocking');
  appShell.hidden = false;

  if (celebrate) {
    appShell.setAttribute('data-revealed', 'true');
    launchConfetti(85);
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      setTimeout(() => playCelestaNote(freq, 0.55), idx * 95);
    });
    announce('Passcode accepted! Welcome to your birthday keepsake, Bhawika.');
  }

  window.scrollTo({ top: 0, behavior: 'auto' });
  if (moveFocus && heroTitleEl) {
    heroTitleEl.focus();
  }
}

function lockMainExperience() {
  try {
    sessionStorage.removeItem(STORAGE_KEYS.unlocked);
  } catch {
    // Ignore
  }
  appShell.hidden = true;
  appShell.removeAttribute('data-revealed');
  passcodeGate.hidden = false;
  passcodeInput.value = '';
  passcodeInput.removeAttribute('aria-invalid');
  passcodeError.textContent = '';
  window.scrollTo({ top: 0, behavior: 'auto' });
  passcodeInput.focus();
  announce('Keepsake locked.');
}

try {
  if (sessionStorage.getItem(STORAGE_KEYS.unlocked) === 'true') {
    revealMainExperience({ celebrate: false, moveFocus: false });
  }
} catch {
  // Ignore
}

passcodeInput.addEventListener('input', () => {
  const formatted = formatBirthdayDigits(passcodeInput.value);
  if (passcodeInput.value !== formatted) {
    passcodeInput.value = formatted;
  }
  if (passcodeInput.getAttribute('aria-invalid') === 'true') {
    passcodeInput.removeAttribute('aria-invalid');
    passcodeError.textContent = '';
  }
});

passcodeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const digits = passcodeInput.value.replace(/\D/g, '');

  if (!digits) {
    passcodeInput.setAttribute('aria-invalid', 'true');
    passcodeError.textContent = 'Please enter your birthday passcode (DD-MM-YY).';
    gateCard.classList.remove('is-shaking');
    void gateCard.offsetWidth;
    gateCard.classList.add('is-shaking');
    passcodeInput.focus();
    return;
  }

  if (digits !== TARGET_BIRTHDAY_DIGITS) {
    passcodeInput.setAttribute('aria-invalid', 'true');
    passcodeError.textContent = 'Not quite — try your special day in DD-MM-YY format.';
    gateCard.classList.remove('is-shaking');
    void gateCard.offsetWidth;
    gateCard.classList.add('is-shaking');
    passcodeInput.focus();
    return;
  }

  passcodeInput.removeAttribute('aria-invalid');
  passcodeError.textContent = '';

  try {
    sessionStorage.setItem(STORAGE_KEYS.unlocked, 'true');
  } catch {
    // Ignore
  }

  if (prefersReducedMotion()) {
    revealMainExperience({ celebrate: true, moveFocus: true });
    return;
  }

  passcodeGate.classList.add('is-unlocking');
  setTimeout(() => {
    revealMainExperience({ celebrate: true, moveFocus: true });
  }, 320);
});

lockKeepsakeBtn.addEventListener('click', lockMainExperience);
