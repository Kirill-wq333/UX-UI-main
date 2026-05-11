(function initPrinciplesBgHLS() {
  const HLS_URL = 'https://customer-cbeadsgr09pnsezs.cloudflarestream.com/697945ca6b876878dba3b23fbd2f1561/manifest/video.m3u8';
  const videoEl = document.getElementById('principles-bg');
  if (!videoEl) return;

  function attachHLS() {
    if (typeof Hls !== 'undefined' && Hls.isSupported()) {
      const hls = new Hls({ autoStartLoad: true });
      hls.loadSource(HLS_URL);
      hls.attachMedia(videoEl);
      hls.on(Hls.Events.MANIFEST_PARSED, () => videoEl.play().catch(() => {}));
    } else if (videoEl.canPlayType('application/vnd.apple.mpegurl')) {
      videoEl.src = HLS_URL;
      videoEl.play().catch(() => {});
    }
  }

  if (typeof Hls === 'undefined') {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.5.7/dist/hls.min.js';
    script.onload = attachHLS;
    document.head.appendChild(script);
  } else {
    attachHLS();
  }
})();


(function initVSectionBgHLS() {
  const HLS_URL = 'https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8';
  const videoEl = document.getElementById('vsection-bg');
  if (!videoEl) return;

  function attachHLS() {
    if (typeof Hls !== 'undefined' && Hls.isSupported()) {
      const hls = new Hls({ autoStartLoad: true });
      hls.loadSource(HLS_URL);
      hls.attachMedia(videoEl);
      hls.on(Hls.Events.MANIFEST_PARSED, () => videoEl.play().catch(() => {}));
    } else if (videoEl.canPlayType('application/vnd.apple.mpegurl')) {
      videoEl.src = HLS_URL;
      videoEl.play().catch(() => {});
    }
  }

  if (typeof Hls === 'undefined') {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/hls.js@1.5.7/dist/hls.min.js';
    script.onload = attachHLS;
    document.head.appendChild(script);
  } else {
    attachHLS();
  }
})();

(function initSmoothScroll() {
  const DURATION = 1100;

  function easeInOutQuart(t) {
    return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  }

  function smoothScrollTo(target) {
    const startY = window.scrollY;
    const endY   = target.getBoundingClientRect().top + startY - 64;
    const dist   = endY - startY;
    let start    = null;

    function step(ts) {
      if (!start) start = ts;
      const elapsed  = ts - start;
      const progress = Math.min(elapsed / DURATION, 1);
      window.scrollTo(0, startY + dist * easeInOutQuart(progress));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  document.addEventListener('click', e => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const id = anchor.getAttribute('href');
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    smoothScrollTo(el);
  });
})();

(function initWheelSmooth() {
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

  let target  = window.scrollY;
  let current = window.scrollY;
  let rafId   = null;
  const EASE  = 0.075;

  function lerp(a, b, t) { return a + (b - a) * t; }

  function tick() {
    current = lerp(current, target, EASE);
    if (Math.abs(current - target) < 0.5) {
      current = target;
      rafId = null;
    } else {
      rafId = requestAnimationFrame(tick);
    }
    window.scrollTo(0, current);
  }

  window.addEventListener('wheel', e => {
    e.preventDefault();
    target += e.deltaY * 1.2;
    target  = Math.max(0, Math.min(target, document.body.scrollHeight - window.innerHeight));
    if (!rafId) rafId = requestAnimationFrame(tick);
  }, { passive: false });

  window.addEventListener('scroll', () => {
    if (!rafId) { target = window.scrollY; current = window.scrollY; }
  }, { passive: true });
})();

const progressBar = document.getElementById('progress-bar');
const navbar      = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  const d   = document.documentElement;
  const pct = d.scrollTop / (d.scrollHeight - d.clientHeight) * 100;
  progressBar.style.width = pct + '%';
  navbar.classList.toggle('scrolled', d.scrollTop > 60);
}, { passive: true });

const burgerBtn  = document.getElementById('burger');
const mobileMenu = document.getElementById('mobile-menu');

function toggleMenu() {
  const open = mobileMenu.classList.toggle('open');
  burgerBtn.classList.toggle('open', open);
  burgerBtn.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

function closeMenu() {
  mobileMenu.classList.remove('open');
  burgerBtn.classList.remove('open');
  burgerBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

window.toggleMenu = toggleMenu;
window.closeMenu  = closeMenu;

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.07, rootMargin: '0px 0px -48px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

(function initWordReveal() {
  const wrap = document.getElementById('word-reveal');
  if (!wrap) return;
  const textEl = wrap.querySelector('.word-reveal-text');
  if (!textEl) return;

  const words = (textEl.textContent || '').trim().split(/\s+/);
  textEl.innerHTML = words.map(w => `<span class="word">${w}</span>`).join(' ');
  const wordSpans = textEl.querySelectorAll('.word');
  const total     = wordSpans.length;

  function updateWords() {
    const rect = wrap.getBoundingClientRect();
    const vh   = window.innerHeight;
    const raw  = (vh - rect.top) / (vh - vh * 0.2);
    const prog = Math.max(0, Math.min(1, raw));
    const lit  = Math.round(prog * total);
    wordSpans.forEach((s, i) => s.classList.toggle('lit', i < lit));
  }

  window.addEventListener('scroll', updateWords, { passive: true });
  updateWords();
})();

(function initVideoTilt() {
  const vw = document.getElementById('video-wrapper');
  if (!vw) return;

  vw.addEventListener('mousemove', e => {
    const r = vw.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    vw.style.transform  = `perspective(1400px) rotateY(${x * 5}deg) rotateX(${-y * 3}deg) scale(1.015)`;
    vw.style.transition = 'transform .1s linear';
  });

  vw.addEventListener('mouseleave', () => {
    vw.style.transform  = 'perspective(1400px) rotateY(0deg) rotateX(0deg) scale(1)';
    vw.style.transition = 'transform .65s cubic-bezier(.16,1,.3,1)';
  });
})();

const BG = '#0c0c0c';

const ROUNDS = [
  {
    good: false,
    category: 'Формы',
    label: 'Форма без подписей к полям',
    hint: 'Поля без лейблов — пользователь не понимает, что вводить. Каждое поле обязано иметь подпись.',
    svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="260" fill="${BG}"/>
      <text x="32" y="34" font-family="Inter,sans-serif" font-size="11" fill="rgba(255,255,255,0.22)" font-weight="600" letter-spacing="2">ФОРМА РЕГИСТРАЦИИ</text>
      ${[0,1,2,3].map(i=>`
        <rect x="32" y="${54+i*46}" width="278" height="34" rx="6" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="1"/>
        <rect x="330" y="${54+i*46}" width="278" height="34" rx="6" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="1"/>
      `).join('')}
      <rect x="32" y="238" width="576" height="34" rx="6" fill="#2dd4bf"/>
      <text x="320" y="260" font-family="Inter,sans-serif" font-size="12" fill="#080808" font-weight="700" text-anchor="middle" letter-spacing="1">ЗАРЕГИСТРИРОВАТЬСЯ</text>
    </svg>`,
  },
  {
    good: true,
    category: 'Кнопки',
    label: 'Иерархия кнопок соблюдена',
    hint: 'Главное действие выделено цветом и размером. Второстепенное — менее заметно. Пользователь сразу видит куда нажать.',
    svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="260" fill="${BG}"/>
      <text x="32" y="55" font-family="Georgia,serif" font-size="32" fill="white" font-style="italic" font-weight="700">Начни обучение сегодня</text>
      <text x="32" y="86" font-family="Inter,sans-serif" font-size="14" fill="rgba(255,255,255,0.38)" font-weight="300">Присоединяйся к 50 000+ студентов по всему миру</text>
      <rect x="32" y="114" width="210" height="54" rx="6" fill="#2dd4bf"/>
      <text x="137" y="146" font-family="Inter,sans-serif" font-size="12" fill="#080808" font-weight="700" text-anchor="middle" letter-spacing="1">НАЧАТЬ БЕСПЛАТНО</text>
      <rect x="260" y="114" width="150" height="54" rx="6" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
      <text x="335" y="146" font-family="Inter,sans-serif" font-size="12" fill="rgba(255,255,255,0.45)" text-anchor="middle">Узнать больше</text>
      <text x="32" y="200" font-family="Inter,sans-serif" font-size="11" fill="rgba(255,255,255,0.18)">Нет кредитной карты • Отмена в любой момент</text>
    </svg>`,
  },
  {
    good: false,
    category: 'CTA',
    label: '6 равнозначных призывов к действию',
    hint: 'Шесть одинаковых CTA конкурируют между собой. Пользователь теряется — нет ни главного действия, ни иерархии.',
    svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="260" fill="${BG}"/>
      <text x="320" y="36" font-family="Inter,sans-serif" font-size="11" fill="rgba(255,255,255,0.25)" text-anchor="middle" letter-spacing="2" font-weight="600">ЧТО ХОЧЕШЬ СДЕЛАТЬ?</text>
      ${['КУПИТЬ','ПОДПИСАТЬСЯ','СКАЧАТЬ','ЧИТАТЬ','СВЯЗАТЬСЯ','СМОТРЕТЬ'].map((t,i)=>`
        <rect x="${32+(i%3)*204}" y="${52+Math.floor(i/3)*80}" width="188" height="56" rx="6" fill="#2dd4bf"/>
        <text x="${126+(i%3)*204}" y="${86+Math.floor(i/3)*80}" font-family="Inter,sans-serif" font-size="11" fill="#080808" font-weight="700" text-anchor="middle" letter-spacing="1">${t}</text>
      `).join('')}
    </svg>`,
  },
  {
    good: false,
    category: 'Навигация',
    label: 'Иконки без текстовых подписей',
    hint: 'Иконки без подписей — пользователь угадывает смысл. Добавляй текст под каждой иконкой.',
    svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="260" fill="${BG}"/>
      <rect y="202" width="640" height="58" fill="#111"/>
      <rect y="202" width="640" height="1" fill="rgba(255,255,255,0.07)"/>
      ${[
        {x:64,  d:'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z'},
        {x:192, d:'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'},
        {x:320, d:'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'},
        {x:448, d:'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9'},
        {x:576, d:'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'},
      ].map(ic=>`<g transform="translate(${ic.x-12},214)"><path d="${ic.d}" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}
      <text x="32" y="108" font-family="Inter,sans-serif" font-size="16" fill="rgba(255,255,255,0.45)" font-weight="300">Мобильное приложение</text>
      <text x="32" y="134" font-family="Inter,sans-serif" font-size="12" fill="rgba(255,255,255,0.22)">Нижняя навигация — 5 иконок без текста</text>
    </svg>`,
  },
  {
    good: true,
    category: 'Иерархия',
    label: 'Правильная визуальная иерархия',
    hint: 'Крупный заголовок → подзаголовок → мелкий текст. Взгляд следует естественно. Размер кодирует важность.',
    svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="260" fill="${BG}"/>
      <text x="32" y="26" font-family="Inter,sans-serif" font-size="9" fill="#2dd4bf" font-weight="600" letter-spacing="2">РАЗДЕЛ · КУРС</text>
      <text x="32" y="78" font-family="Georgia,serif" font-size="44" fill="white" font-style="italic" font-weight="700">Основы дизайна</text>
      <text x="32" y="110" font-family="Inter,sans-serif" font-size="18" fill="rgba(255,255,255,0.62)" font-weight="300">Как строить интерфейсы, которые работают</text>
      <text x="32" y="138" font-family="Inter,sans-serif" font-size="13" fill="rgba(255,255,255,0.32)" font-weight="300">Принципы иерархии, сетки, типографики и обратной связи.</text>
      <rect x="32" y="162" width="156" height="48" rx="6" fill="#2dd4bf"/>
      <text x="110" y="191" font-family="Inter,sans-serif" font-size="11" fill="#080808" font-weight="700" text-anchor="middle" letter-spacing="1">НАЧАТЬ →</text>
      <text x="206" y="191" font-family="Inter,sans-serif" font-size="11" fill="rgba(255,255,255,0.35)">Посмотреть программу</text>
    </svg>`,
  },
  {
    good: false,
    category: 'Контраст',
    label: 'Плохой контраст текста на фоне',
    hint: 'Светло-серый текст на белом фоне нечитаем. WCAG требует контраст 4.5:1. Это обязательный стандарт, не опция.',
    svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="260" fill="#f5f5f5"/>
      <text x="32" y="44" font-family="Georgia,serif" font-size="28" fill="#222" font-weight="700">Настройки аккаунта</text>
      <text x="32" y="76" font-family="Inter,sans-serif" font-size="13" fill="#bbb">Управляйте своим профилем и предпочтениями</text>
      <rect x="32" y="96" width="576" height="1" fill="#e5e5e5"/>
      <text x="32" y="126" font-family="Inter,sans-serif" font-size="12" fill="#ccc">Имя пользователя</text>
      <rect x="32" y="138" width="440" height="36" rx="6" fill="white" stroke="#eee" stroke-width="1"/>
      <text x="48" y="161" font-family="Inter,sans-serif" font-size="13" fill="#d0d0d0">Введите ваше имя...</text>
      <text x="32" y="204" font-family="Inter,sans-serif" font-size="12" fill="#c8c8c8">Email адрес</text>
      <rect x="32" y="216" width="440" height="36" rx="6" fill="white" stroke="#eee" stroke-width="1"/>
      <text x="48" y="239" font-family="Inter,sans-serif" font-size="13" fill="#d0d0d0">Введите email...</text>
    </svg>`,
  },
  {
    good: true,
    category: 'Обратная связь',
    label: 'Чёткая обратная связь при ошибке',
    hint: 'Ошибка обозначена цветом, иконкой и текстом. Пользователь понимает что не так и как исправить.',
    svg: `<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="260" fill="${BG}"/>
      <text x="32" y="38" font-family="Inter,sans-serif" font-size="13" fill="rgba(255,255,255,0.5)" font-weight="500">Email адрес</text>
      <rect x="32" y="50" width="576" height="44" rx="6" fill="rgba(224,64,64,0.08)" stroke="rgba(224,64,64,0.55)" stroke-width="1.5"/>
      <text x="52" y="77" font-family="Inter,sans-serif" font-size="14" fill="rgba(255,255,255,0.6)">aleksey@</text>
      <text x="32" y="112" font-family="Inter,sans-serif" font-size="12" fill="#e87575">⚠ Введите корректный email адрес (например: user@mail.ru)</text>
      <text x="32" y="148" font-family="Inter,sans-serif" font-size="13" fill="rgba(255,255,255,0.5)" font-weight="500">Пароль</text>
      <rect x="32" y="160" width="576" height="44" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
      <text x="52" y="187" font-family="Inter,sans-serif" font-size="14" fill="rgba(255,255,255,0.6)">••••••••</text>
      <rect x="32" y="222" width="576" height="44" rx="6" fill="#2dd4bf"/>
      <text x="320" y="249" font-family="Inter,sans-serif" font-size="13" fill="#080808" font-weight="700" text-anchor="middle" letter-spacing="0.5">ВОЙТИ</text>
    </svg>`,
  },
];

const RESULT_MSGS = [
  'Не беда — дизайн требует практики. Пересмотри принципы и попробуй снова.',
  'Неплохое начало! Некоторые паттерны уже знакомы. Продолжай практиковаться.',
  'Хороший результат! Ты улавливаешь суть UX/UI дизайна.',
  'Отлично! Ты хорошо понимаешь разницу между хорошим и плохим UI.',
  'Превосходно! Острый глаз дизайнера — ты замечаешь ошибки мгновенно.',
];

const TIMER_MS    = 8000;
const BASE_PTS    = 10;
const SPEED_BONUS = 5;
const STREAK_MULT = [1, 1, 1.2, 1.5, 2];

let round    = 0;
let score    = 0;
let streak   = 0;
let answered = false;
let correct  = 0;
let timerRAF = null;
let timerStart = 0;

const $ = id => document.getElementById(id);
const elScore    = $('score-display');
const elStreak   = $('streak-display');
const elPreview  = $('ui-preview');
const elQues     = $('game-ques');
const elCategory = $('game-category');
const elFb       = $('game-fb');
const elFbPts    = $('game-points');
const elCard     = $('game-card');
const elGood     = $('btn-good');
const elBad      = $('btn-bad');
const elNext     = $('next-btn');
const elPlaying  = $('game-playing');
const elResult   = $('game-result');
const elFinal    = $('final-score');
const elMsg      = $('result-msg');
const elTimerBar = $('timer-bar');
const elPtsHint  = $('points-hint');
const elPopup    = $('score-popup');
const elStars    = $('result-stars');
const elAccuracy = $('result-accuracy');
const elBreak    = $('result-breakdown');

function getDots() { return document.querySelectorAll('.gdot'); }

function startTimer() {
  timerStart = performance.now();
  if (timerRAF) cancelAnimationFrame(timerRAF);

  function tick() {
    const elapsed  = performance.now() - timerStart;
    const progress = Math.max(0, 1 - elapsed / TIMER_MS);
    elTimerBar.style.transform = `scaleX(${progress})`;

    if (progress < 0.35)     { elTimerBar.classList.add('danger');   elTimerBar.classList.remove('warning'); }
    else if (progress < 0.6) { elTimerBar.classList.add('warning');  elTimerBar.classList.remove('danger'); }
    else                     { elTimerBar.classList.remove('warning','danger'); }

    const speedBonus = Math.round(progress * SPEED_BONUS);
    const mult = STREAK_MULT[Math.min(streak, STREAK_MULT.length - 1)];
    const total = Math.round((BASE_PTS + speedBonus) * mult);
    elPtsHint.innerHTML = `+${total} очков${mult > 1 ? ` <b>×${mult}</b>` : ''}`;

    if (elapsed >= TIMER_MS) { if (!answered) timeUp(); return; }
    timerRAF = requestAnimationFrame(tick);
  }
  timerRAF = requestAnimationFrame(tick);
}

function stopTimer() {
  if (timerRAF) { cancelAnimationFrame(timerRAF); timerRAF = null; }
}

function timeUp() {
  answered = true;
  stopTimer();
  streak = 0;
  updateStreak();
  const r = ROUNDS[round];
  elFb.className   = 'gfb show no';
  elFb.textContent = '⏱ Время вышло! ' + r.hint;
  elCard.classList.add('wrong');
  getDots()[round].className = 'gdot miss';
  elGood.disabled = elBad.disabled = true;
  elTimerBar.style.transform = 'scaleX(0)';
  elNext.style.display = 'flex';
  elNext.textContent   = round < ROUNDS.length - 1 ? 'Следующий →' : 'Результат →';
  elPtsHint.innerHTML  = '+0 — время вышло';
}

function updateStreak() {
  const mult = STREAK_MULT[Math.min(streak, STREAK_MULT.length - 1)];
  elStreak.textContent = streak > 1 ? `×${mult.toFixed(mult % 1 === 0 ? 0 : 1)} 🔥` : '×0';
  elStreak.style.color = streak > 2 ? '#f59e0b' : streak > 0 ? 'var(--accent)' : 'var(--muted)';
}

function showPopup(text) {
  elPopup.textContent = text;
  elPopup.className   = 'score-popup';
  void elPopup.offsetWidth;
  elPopup.classList.add('fire');
  setTimeout(() => { elPopup.className = 'score-popup'; }, 950);
}

function renderRound() {
  const r = ROUNDS[round];
  elPreview.innerHTML    = r.svg;
  elQues.textContent     = r.label;
  elCategory.textContent = r.category;
  elFb.className         = 'gfb';
  elFb.textContent       = '';
  elFbPts.style.display  = 'none';
  elNext.style.display   = 'none';
  elGood.className       = 'gchoice gchoice-good';
  elBad.className        = 'gchoice gchoice-bad';
  elGood.disabled        = elBad.disabled = false;
  elCard.className       = 'gcard';
  elTimerBar.style.transform = 'scaleX(1)';

  getDots().forEach((dot, i) => {
    dot.className = 'gdot';
    if (i < round)   dot.classList.add('done');
    if (i === round) dot.classList.add('active');
  });

  answered = false;
  startTimer();
}

function pick(isGood) {
  if (answered) return;
  answered = true;
  stopTimer();

  const r         = ROUNDS[round];
  const ok        = isGood === r.good;
  const elapsed   = performance.now() - timerStart;
  const timeLeft  = Math.max(0, 1 - elapsed / TIMER_MS);
  const speedBonus = Math.round(timeLeft * SPEED_BONUS);

  if (ok) {
    correct++;
    streak++;
    const mult = STREAK_MULT[Math.min(streak, STREAK_MULT.length - 1)];
    const pts  = Math.round((BASE_PTS + speedBonus) * mult);
    score += pts;
    elScore.textContent   = score;
    elFb.className        = 'gfb show ok';
    elFb.textContent      = '✓ Верно! ' + r.hint;
    elCard.classList.add('correct');
    getDots()[round].className = 'gdot done';
    elFbPts.style.display = 'block';
    elFbPts.className     = 'gfb-points show';
    elFbPts.style.color   = 'var(--accent)';
    elFbPts.textContent   = `+${pts} очков${mult > 1 ? ` (серия ×${mult.toFixed(mult%1===0?0:1)})` : ''}`;
    showPopup(`+${pts}`);
  } else {
    streak = 0;
    elFb.className   = 'gfb show no';
    elFb.textContent = '✗ Не совсем. ' + r.hint;
    elCard.classList.add('wrong');
    getDots()[round].className = 'gdot miss';
    elFbPts.style.display = 'block';
    elFbPts.className     = 'gfb-points show';
    elFbPts.style.color   = '#e87575';
    elFbPts.textContent   = '+0 очков';
  }

  updateStreak();

  if (r.good) { elGood.classList.add('good'); if (!ok) elBad.classList.add('bad'); }
  else        { elBad.classList.add('good');  if (!ok) elGood.classList.add('bad'); }
  elGood.disabled = elBad.disabled = true;
  elNext.style.display = 'flex';
  elNext.textContent   = round < ROUNDS.length - 1 ? 'Следующий →' : 'Результат →';
  elPtsHint.innerHTML  = '';
}

function nextRound() {
  round++;
  if (round >= ROUNDS.length) showResult();
  else renderRound();
}

function showResult() {
  elPlaying.style.display = 'none';
  elResult.style.display  = 'block';
  elFinal.textContent     = score;

  const pct = Math.round(correct / ROUNDS.length * 100);
  elAccuracy.textContent = `${correct}/${ROUNDS.length} правильно · ${pct}% точность`;

  const stars = correct >= 7 ? 3 : correct >= 5 ? 2 : correct >= 3 ? 1 : 0;
  elStars.textContent = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);

  elMsg.textContent = RESULT_MSGS[
    correct === ROUNDS.length ? 4 : correct >= 5 ? 3 : correct >= 4 ? 2 : correct >= 2 ? 1 : 0
  ];

  const wrong = ROUNDS.length - correct;
  elBreak.innerHTML = `
    <div class="breakdown-item"><div class="breakdown-val green">${correct}</div><span class="breakdown-lbl">Верно</span></div>
    <div class="breakdown-item"><div class="breakdown-val red">${wrong}</div><span class="breakdown-lbl">Ошибок</span></div>
    <div class="breakdown-item"><div class="breakdown-val">${score}</div><span class="breakdown-lbl">Очков</span></div>
  `;
}

function restartGame() {
  round = 0; score = 0; streak = 0; correct = 0;
  elScore.textContent     = '0';
  updateStreak();
  elPlaying.style.display = 'block';
  elResult.style.display  = 'none';
  getDots().forEach(d => { d.className = 'gdot'; });
  renderRound();
}

function startGame() {
  const startEl = document.getElementById('game-start');
  const wrapEl  = document.getElementById('game-wrap');
  if (startEl) startEl.style.display = 'none';
  if (wrapEl)  wrapEl.style.display  = 'block';
  updateStreak();
  renderRound();
}

function restartGameFull() {
  round = 0; score = 0; streak = 0; correct = 0;
  elScore.textContent     = '0';
  updateStreak();
  elPlaying.style.display = 'block';
  elResult.style.display  = 'none';
  getDots().forEach(d => { d.className = 'gdot'; });
  renderRound();
}

window.pick        = pick;
window.nextRound   = nextRound;
window.restartGame = restartGameFull;
window.startGame   = startGame;

updateStreak();