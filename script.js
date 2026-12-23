/**
 * 2027 VIP INTERACTIVE GIFT ENGINE - FARES DEV STUDIO
 * 7 Stages: Sealed Envelope -> Live Counter & Audio -> 3D Flip Memories ->
 * Typewriter Letter -> 2027 Wish Jar -> Playful Choice -> VIP Ticket Image Export + Fireworks
 */

const STATE = {
  stage: 1,
  totalStages: 7,
  theme: 'theme-romantic',
  sender: 'فارس',
  receiver: 'قدورتي',
  startDate: '2026-04-19',
  letterText: 'سنة 2026 كانت أجمل سنة في حياتي عشان إنتِ فيها.. كل لحظة عدت علينا كانت بتأكدلي إن وجودك هو أحلى نعمة. داخلين 2027 وإحنا مع بعض، ويا رب تبقى سنة كلها فرحة ونجاح لينا سوا ❤️',
  latestWish: 'نفضل سوا في كل سنيننا الجاية ❤️',
  photos: [
    { src: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80', caption: 'أول مرة اتكلمنا فيها وضحكنا من قلبنا ✨' },
    { src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80', caption: 'أحلى خروجة في 2026 مش هتتنسي أبداً 🌟' },
    { src: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=600&q=80', caption: 'كل تفصيلة معاك بتفرق في يومي 💛' },
    { src: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?auto=format&fit=crop&w=600&q=80', caption: 'مستنيين 2027 عشان نعمل ذكريات أكتر 🎆' }
  ]
};

// ==========================================
// 1. خلفية الجسيمات والألعاب النارية (Canvas)
// ==========================================
const bgCanvas = document.getElementById('bg-canvas');
const bgCtx = bgCanvas.getContext('2d');
let cw = bgCanvas.width = window.innerWidth;
let ch = bgCanvas.height = window.innerHeight;

window.addEventListener('resize', () => {
  cw = bgCanvas.width = window.innerWidth;
  ch = bgCanvas.height = window.innerHeight;
});

let ambientParticles = [];
let burstParticles = [];

function initAmbient() {
  ambientParticles = [];
  for (let i = 0; i < 45; i++) {
    ambientParticles.push({
      x: Math.random() * cw,
      y: Math.random() * ch,
      vy: -(0.3 + Math.random() * 0.7),
      size: 10 + Math.random() * 12,
      alpha: 0.2 + Math.random() * 0.45
    });
  }
}
initAmbient();

function triggerCelebration(count = 65) {
  const symbols = STATE.theme === 'theme-romantic' ? ['❤️', '✨', '💛', '🎆'] : ['⭐', '🔥', '✨', '🎆'];
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 2 + Math.random() * 7;
    burstParticles.push({
      x: cw / 2,
      y: ch / 2,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 2,
      alpha: 1,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      size: 16 + Math.random() * 14
    });
  }
}

function animateBg() {
  bgCtx.clearRect(0, 0, cw, ch);
  const symbol = STATE.theme === 'theme-romantic' ? '❤' : '✦';
  const color = STATE.theme === 'theme-romantic' ? '#ff2e63' : '#00e5ff';

  ambientParticles.forEach(p => {
    p.y += p.vy;
    if (p.y < -20) { p.y = ch + 20; p.x = Math.random() * cw; }
    bgCtx.save();
    bgCtx.globalAlpha = p.alpha;
    bgCtx.fillStyle = color;
    bgCtx.font = `${p.size}px Arial`;
    bgCtx.fillText(symbol, p.x, p.y);
    bgCtx.restore();
  });

  burstParticles.forEach((b, idx) => {
    b.x += b.vx;
    b.y += b.vy;
    b.vy += 0.14;
    b.alpha -= 0.015;
    if (b.alpha <= 0) {
      burstParticles.splice(idx, 1);
    } else {
      bgCtx.save();
      bgCtx.globalAlpha = b.alpha;
      bgCtx.font = `${b.size}px Arial`;
      bgCtx.fillText(b.symbol, b.x, b.y);
      bgCtx.restore();
    }
  });

  requestAnimationFrame(animateBg);
}
animateBg();

// ==========================================
// 2. التنقل بين المراحل الـ 7
// ==========================================
function goToStage(num) {
  STATE.stage = num;
  document.querySelectorAll('.stage-card').forEach(c => c.classList.remove('active'));
  document.getElementById(`stage-${num}`).classList.add('active');

  document.getElementById('stage-label').textContent = `المرحلة ${num} / ${STATE.totalStages}`;
  document.getElementById('progress-fill').style.width = `${(num / STATE.totalStages) * 100}%`;

  if (num === 4) startTypewriter();
  if (num === 7) {
    triggerCelebration(90);
    setTimeout(() => triggerCelebration(70), 700);
  }
}

document.querySelectorAll('.next-btn[data-next]').forEach(btn => {
  btn.addEventListener('click', () => {
    goToStage(parseInt(btn.dataset.next, 10));
  });
});

// المرحلة 1: فتح الظرف
const envelope = document.getElementById('envelope-wrapper');
envelope.addEventListener('click', () => {
  envelope.classList.add('opened');
  triggerCelebration(50);
  setTimeout(() => goToStage(2), 750);
});

// ==========================================
// 3. المرحلة 2: عداد الذكريات + مشغل الصوت
// ==========================================
function updateCounter() {
  const start = new Date(STATE.startDate + 'T00:00:00');
  const now = new Date();
  const diff = Math.max(0, now - start);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById('cnt-days').textContent = String(days).padStart(2, '0');
  document.getElementById('cnt-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cnt-mins').textContent = String(mins).padStart(2, '0');
  document.getElementById('cnt-secs').textContent = String(secs).padStart(2, '0');
}
setInterval(updateCounter, 1000);
updateCounter();

const bgAudio = document.getElementById('bg-audio');
const playBtn = document.getElementById('play-audio-btn');
const visualizer = document.getElementById('visualizer');

playBtn.addEventListener('click', () => {
  if (!bgAudio.src) {
    alert('💡 ارفع ملف صوتي (MP3) من زر "تخصيص" فوق عشان يشتغل هنا!');
    return;
  }
  if (bgAudio.paused) {
    bgAudio.play();
    playBtn.textContent = '⏸';
    visualizer.classList.add('playing');
  } else {
    bgAudio.pause();
    playBtn.textContent = '▶';
    visualizer.classList.remove('playing');
  }
});

// ==========================================
// 4. المرحلة 3: كروت الصور 3D Flip
// ==========================================
function renderMemoryCards() {
  const grid = document.getElementById('memory-cards-grid');
  grid.innerHTML = '';
  STATE.photos.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'flip-card';
    card.innerHTML = `
      <div class="flip-inner">
        <div class="flip-front">
          <img src="${item.src}" alt="Memory" />
          <span class="tap-badge">اضغط لقلب الصورة ↻</span>
        </div>
        <div class="flip-back">
          <p>${item.caption}</p>
        </div>
      </div>
    `;
    card.addEventListener('click', () => card.classList.toggle('flipped'));
    grid.appendChild(card);
  });
}
renderMemoryCards();

// ==========================================
// 5. المرحلة 4: الكتابة التلقائية (Typewriter)
// ==========================================
let typeTimer = null;
function startTypewriter() {
  clearInterval(typeTimer);
  const el = document.getElementById('typewriter-text');
  el.textContent = '';
  let idx = 0;
  typeTimer = setInterval(() => {
    el.textContent += STATE.letterText[idx] || '';
    idx++;
    if (idx >= STATE.letterText.length) clearInterval(typeTimer);
  }, 38);
}

document.getElementById('instant-letter-btn').addEventListener('click', () => {
  clearInterval(typeTimer);
  document.getElementById('typewriter-text').textContent = STATE.letterText;
});

// ==========================================
// 6. المرحلة 5: جرة الأمنيات المضيئة لـ 2027
// ==========================================
document.getElementById('add-wish-btn').addEventListener('click', () => {
  const inp = document.getElementById('wish-input');
  const val = inp.value.trim();
  if (!val) return;

  STATE.latestWish = val;
  document.getElementById('t-wish').textContent = `"${val}"`;

  const jar = document.getElementById('jar-glass');
  const star = document.createElement('div');
  star.className = 'jar-star';
  star.textContent = `★ ${val}`;
  star.style.top = `${15 + Math.random() * 65}%`;
  star.style.left = `${8 + Math.random() * 35}%`;
  jar.appendChild(star);

  inp.value = '';
  triggerCelebration(25);
});

// ==========================================
// 7. المرحلة 6: السؤال الكوميدي وهروب الزرار
// ==========================================
const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const funnyTexts = [
  'متأكد؟ فكر تاني 😂',
  'الزرار ده بايظ دوس التاني 😜',
  'هزعل منك بجد والله 😢',
  'مفيش مفر من 2027 سوا ❤️',
  'خلاص دوس موافق بقى 😂🔥'
];
let dodgeCount = 0;

function dodgeNoButton() {
  const rx = (Math.random() - 0.5) * 180;
  const ry = (Math.random() - 0.5) * 90;
  noBtn.style.transform = `translate(${rx}px, ${ry}px)`;
  noBtn.textContent = funnyTexts[dodgeCount % funnyTexts.length];
  dodgeCount++;
  yesBtn.style.transform = `scale(${Math.min(1.35, 1 + dodgeCount * 0.06)})`;
}

noBtn.addEventListener('mouseover', dodgeNoButton);
noBtn.addEventListener('click', dodgeNoButton);

yesBtn.addEventListener('click', () => {
  goToStage(7);
});

// ==========================================
// 8. المرحلة 7: تحميل التذكرة كصورة للستوري
// ==========================================
document.getElementById('download-ticket-btn').addEventListener('click', () => {
  const tCanvas = document.createElement('canvas');
  tCanvas.width = 1080;
  tCanvas.height = 620;
  const tCtx = tCanvas.getContext('2d');

  // خلفية التذكرة
  tCtx.fillStyle = '#0d0d17';
  tCtx.fillRect(0, 0, 1080, 620);
  tCtx.strokeStyle = '#ffd700';
  tCtx.lineWidth = 6;
  tCtx.strokeRect(20, 20, 1040, 580);

  // هيدر ذهبي
  tCtx.fillStyle = '#ffd700';
  tCtx.fillRect(20, 20, 1040, 75);
  tCtx.fillStyle = '#050508';
  tCtx.font = 'bold 28px Arial';
  tCtx.fillText('2027 VIP BOARDING PASS  //  FIRST CLASS', 55, 68);

  // الأسماء
  tCtx.fillStyle = '#ffffff';
  tCtx.font = 'bold 44px Cairo, Arial';
  tCtx.fillText(`من: ${STATE.sender}   ❤️   إلى: ${STATE.receiver}`, 80, 195);

  // الأمنية
  tCtx.fillStyle = '#ffd700';
  tCtx.font = 'bold 30px Cairo, Arial';
  tCtx.fillText('أمنية 2027 المسجلة:', 80, 295);
  tCtx.fillStyle = '#e0e0f5';
  tCtx.font = '32px Cairo, Arial';
  tCtx.fillText(`"${STATE.latestWish}"`, 80, 355);

  // توقيعك
  tCtx.fillStyle = '#8888a5';
  tCtx.font = '24px Arial';
  tCtx.fillText('CRAFTED BY FARES DEV STUDIO  |  2027 EDITION', 80, 545);

  const link = document.createElement('a');
  link.download = `2027_VIP_Ticket_${STATE.receiver}.png`;
  link.href = tCanvas.toDataURL('image/png');
  link.click();
});

document.getElementById('restart-all-btn').addEventListener('click', () => {
  envelope.classList.remove('opened');
  dodgeCount = 0;
  noBtn.style.transform = 'none';
  yesBtn.style.transform = 'none';
  goToStage(1);
});

// ==========================================
// 9. استوديو تخصيص العملاء (Client Customizer)
// ==========================================
const studioDrawer = document.getElementById('studio-drawer');
document.getElementById('open-studio-btn').addEventListener('click', () => studioDrawer.classList.remove('hidden'));
document.getElementById('close-studio-btn').addEventListener('click', () => studioDrawer.classList.add('hidden'));

window.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.key.toLowerCase() === 'd') studioDrawer.classList.toggle('hidden');
});

document.getElementById('apply-custom-btn').addEventListener('click', () => {
  STATE.theme = document.getElementById('mode-select').value;
  document.body.className = STATE.theme;

  STATE.sender = document.getElementById('inp-sender').value || 'فارس';
  STATE.receiver = document.getElementById('inp-receiver').value || 'أغلى الناس';
  STATE.startDate = document.getElementById('inp-date').value || '2026-04-19';
  STATE.letterText = document.getElementById('inp-letter').value;

  document.getElementById('display-sender').textContent = STATE.sender;
  document.getElementById('display-receiver').textContent = STATE.receiver;
  document.getElementById('display-start-date').textContent = STATE.startDate.split('-').reverse().join(' / ');
  document.getElementById('t-sender').textContent = STATE.sender;
  document.getElementById('t-receiver').textContent = STATE.receiver;

  // تحديث النصوص لو وضع صحاب
  if (STATE.theme === 'theme-friends') {
    document.getElementById('playful-question').textContent = 'جاهزين نكمل شقاوة ونجاح في 2027 سوا؟ 🤝🔥';
  } else {
    document.getElementById('playful-question').textContent = 'قولي بصراحة.. جاهز نكمل 2027 سوا؟ ❤️';
  }

  // رفع الصوت
  const audioFile = document.getElementById('inp-audio').files[0];
  if (audioFile) {
    bgAudio.src = URL.createObjectURL(audioFile);
    document.getElementById('audio-title').textContent = audioFile.name;
  }

  // رفع الصور
  const photoFiles = document.getElementById('inp-photos').files;
  if (photoFiles.length > 0) {
    STATE.photos = [];
    Array.from(photoFiles).slice(0, 4).forEach((file, i) => {
      STATE.photos.push({
        src: URL.createObjectURL(file),
        caption: `ذكرى مميزة رقم ${i + 1} من 2026 ✨`
      });
    });
    renderMemoryCards();
  }

  updateCounter();
  studioDrawer.classList.add('hidden');
  alert('✅ تم تطبيق بيانات العميل بنجاح! تقدر تبدأ العرض وتصوره دلوقتي.');
});