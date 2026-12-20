/**
 * 🎙️ Изменение Голоса | Voice Changer — Interactive JavaScript
 * Unified A/B Voice Demo Studio (Male -> Female/Effects & Female -> Male),
 * Web Audio API FFT Waveform Visualizer & UI Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  initHamburgerMenu();
  initVoiceDemoStudio();
  initFaqAccordion();
  initStickyMobileCta();
  initWaveformVisualizer();
  initArticlesGrid();
  initReferralCalculator();
});

// ==========================================================================
// 1. Unified Interactive Voice Demo Studio (Seamless A/B Switching)
// ==========================================================================
const AUDIO_VERSION = '2';

const AUDIO_PATHS = {
  // Originals
  male_original: `assets/audio/male_original.mp3?v=${AUDIO_VERSION}`,
  female_original: `assets/audio/female_original.mp3?v=${AUDIO_VERSION}`,

  // Male -> Female
  girl_alisa: `assets/audio/girl_alisa.mp3?v=${AUDIO_VERSION}`,
  girl_eva: `assets/audio/girl_eva.mp3?v=${AUDIO_VERSION}`,
  girl_victoria: `assets/audio/girl_victoria.mp3?v=${AUDIO_VERSION}`,
  girl_mia: `assets/audio/girl_mia.mp3?v=${AUDIO_VERSION}`,
  girl_kira: `assets/audio/girl_kira.mp3?v=${AUDIO_VERSION}`,

  // Male -> Fun & Effects
  child: `assets/audio/child.mp3?v=${AUDIO_VERSION}`,
  chipmunk: `assets/audio/chipmunk.mp3?v=${AUDIO_VERSION}`,
  robot: `assets/audio/robot.mp3?v=${AUDIO_VERSION}`,
  monster: `assets/audio/monster.mp3?v=${AUDIO_VERSION}`,
  radio: `assets/audio/radio.mp3?v=${AUDIO_VERSION}`,
  alien: `assets/audio/alien.mp3?v=${AUDIO_VERSION}`,
  speed: `assets/audio/speed.mp3?v=${AUDIO_VERSION}`,
  slowed_reverb: `assets/audio/slowed_reverb.mp3?v=${AUDIO_VERSION}`,

  // Female -> Male
  man_maxim: `assets/audio/man_maxim.mp3?v=${AUDIO_VERSION}`,
  man_artem: `assets/audio/man_artem.mp3?v=${AUDIO_VERSION}`,
  man_dmitry: `assets/audio/man_dmitry.mp3?v=${AUDIO_VERSION}`,
  man_mark: `assets/audio/man_mark.mp3?v=${AUDIO_VERSION}`,
  man_viktor: `assets/audio/man_viktor.mp3?v=${AUDIO_VERSION}`,
};

const PRESET_META = {
  male_original: {
    emoji: '👨',
    name: 'Оригинал',
    tag: 'Мужской голос',
    desc: 'Исходная запись мужского голоса без обработки — сравните с пресетами ниже',
  },
  female_original: {
    emoji: '👩',
    name: 'Оригинал',
    tag: 'Женский голос',
    desc: 'Исходная запись женского голоса без обработки — сравните с мужскими пресетами',
  },
  girl_alisa: {
    emoji: '🌸',
    name: 'Алиса',
    tag: 'Женский сопрано',
    desc: 'Нежный, чистый и гармоничный женский голос без эффекта бурундука',
  },
  girl_eva: {
    emoji: '🌙',
    name: 'Ева',
    tag: 'Шёлковый софт',
    desc: 'Мягкий шелковистый тембр с лёгким интимным пространственным объёмом',
  },
  girl_victoria: {
    emoji: '🍷',
    name: 'Виктория',
    tag: 'Бархатный альт',
    desc: 'Чувственный, глубокий и солидный женский альт с тёплыми обертонами',
  },
  girl_mia: {
    emoji: '🍓',
    name: 'Мия',
    tag: 'Молодая звонкая',
    desc: 'Игривая, звонкая молодая девушка с яркими высокими формантами',
  },
  girl_kira: {
    emoji: '⚡',
    name: 'Кира',
    tag: 'Деловой меццо',
    desc: 'Уверенная, энергичная девушка с чёткой дикцией и акцентированным презенсом',
  },
  child: {
    emoji: '🧒',
    name: 'Ребёнок',
    tag: 'Весёлый детский',
    desc: 'Звонкий детский голос с характерным укороченным речевым трактом',
  },
  chipmunk: {
    emoji: '🦹',
    name: 'Бурундук / Гелий',
    tag: 'Мультяшный пранк',
    desc: 'Забавный высокий мультяшный голос, как после вдоха гелия из шарика',
  },
  robot: {
    emoji: '🤖',
    name: 'Робот / Киборг',
    tag: 'Sci-Fi эффект',
    desc: 'Механический металлический голос с фленджером, модуляцией и хорусом',
  },
  monster: {
    emoji: '👻',
    name: 'Монстр / Демон',
    tag: 'Horror эффект',
    desc: 'Зловещий демонический рык с глубокими басами и инфернальным эхом',
  },
  radio: {
    emoji: '📻',
    name: 'Рация спецназа',
    tag: 'Эффект эфира',
    desc: 'Аутентичный звук переговоров по армейской рации с полосовым фильтром',
  },
  alien: {
    emoji: '👽',
    name: 'Пришелец',
    tag: 'Космос',
    desc: 'Неземной вибрирующий голос с космической реверберацией и вибрато',
  },
  speed: {
    emoji: '⚡',
    name: 'Ускорение x1.3',
    tag: 'Быстрая речь',
    desc: 'Энергичная ускоренная речь без изменения высоты вашего голоса',
  },
  slowed_reverb: {
    emoji: '🐌',
    name: 'Slowed + Reverb',
    tag: 'Атмосферный вайб',
    desc: 'Замедленный атмосферный звук с глубоким мечтательным эхом',
  },
  man_maxim: {
    emoji: '🎙️',
    name: 'Максим',
    tag: 'Дикторский баритон',
    desc: 'Солидный, уверенный мужской баритон — как у диктора или ведущего подкаста',
  },
  man_artem: {
    emoji: '🦁',
    name: 'Артём',
    tag: 'Брутальный бас',
    desc: 'Глубокий, мужественный плотный низкий тембр с грудными обертонами',
  },
  man_dmitry: {
    emoji: '⚡',
    name: 'Дмитрий',
    tag: 'Молодой тенор',
    desc: 'Энергичный, живой и харизматичный мужской тенор',
  },
  man_mark: {
    emoji: '☕',
    name: 'Марк',
    tag: 'Бархатный софт',
    desc: 'Спокойный, мягкий и доверительный тембр для аудиокниг и спокойной речи',
  },
  man_viktor: {
    emoji: '🎬',
    name: 'Виктор',
    tag: 'Кинотрейлер',
    desc: 'Кинематографичный эпический бас с мощными низами, как в трейлерах',
  },
};

const demoState = {
  source: 'male', // 'male' | 'female'
  mode: 'preset', // 'original' | 'preset'
  selectedPreset: {
    male: 'girl_alisa',
    female: 'man_maxim',
  },
  isPlaying: false,
  currentTrackId: null,
};

const audioCache = new Map(); // trackId -> { audio: HTMLAudioElement, connected: boolean }
let currentAudio = null;
let audioCtx = null;
let analyserNode = null;
let isVisualizerActive = false;

function getAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    audioCtx = new AudioContext();
    analyserNode = audioCtx.createAnalyser();
    analyserNode.fftSize = 64;
    analyserNode.smoothingTimeConstant = 0.8;
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function getOrCreateAudioEntry(trackId) {
  if (audioCache.has(trackId)) {
    return audioCache.get(trackId);
  }
  const src = AUDIO_PATHS[trackId];
  if (!src) return null;

  const audio = new Audio(src);
  audio.preload = 'auto';
  const entry = { audio, connected: false };

  audio.addEventListener('timeupdate', () => {
    if (currentAudio === audio) {
      updateProgressUI(audio.currentTime, audio.duration);
    }
  });

  audio.addEventListener('loadedmetadata', () => {
    if (currentAudio === audio) {
      updateProgressUI(audio.currentTime, audio.duration);
    }
  });

  audio.addEventListener('ended', () => {
    if (currentAudio === audio) {
      demoState.isPlaying = false;
      isVisualizerActive = false;
      audio.currentTime = 0;
      updateProgressUI(0, audio.duration || 10);
      syncDemoUI();
    }
  });

  audio.addEventListener('error', () => {
    if (currentAudio === audio) {
      stopDemoAudio(true);
    }
  });

  audioCache.set(trackId, entry);
  return entry;
}

function connectToAnalyser(entry) {
  if (!entry || entry.connected) return;
  try {
    const ctx = getAudioContext();
    if (ctx && analyserNode) {
      const source = ctx.createMediaElementSource(entry.audio);
      source.connect(analyserNode);
      analyserNode.connect(ctx.destination);
      entry.connected = true;
    }
  } catch (e) {
    // Fallback gracefully if MediaElementSource cannot be attached
  }
}

function getActiveTrackId() {
  if (demoState.mode === 'original') {
    return demoState.source === 'male' ? 'male_original' : 'female_original';
  }
  return demoState.selectedPreset[demoState.source];
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function updateProgressUI(currentTime, duration) {
  const overlay = document.getElementById('demoProgressOverlay');
  const head = document.getElementById('demoProgressHead');
  const wrap = document.getElementById('demoWaveformWrap');
  const timeEl = document.getElementById('demoTimeDisplay');

  const safeDur = Number.isFinite(duration) && duration > 0 ? duration : 10;
  const pct = Math.max(0, Math.min(100, (currentTime / safeDur) * 100));

  if (overlay) overlay.style.width = `${pct}%`;
  if (head) head.style.left = `${pct}%`;
  if (wrap) wrap.classList.toggle('has-progress', pct > 0.2);
  if (timeEl) timeEl.textContent = `${formatTime(currentTime)} / ${formatTime(safeDur)}`;
}

function stopDemoAudio(resetTime = false) {
  if (currentAudio) {
    currentAudio.pause();
    if (resetTime) {
      currentAudio.currentTime = 0;
    }
  }
  demoState.isPlaying = false;
  isVisualizerActive = false;
  if (resetTime) {
    updateProgressUI(0, currentAudio && Number.isFinite(currentAudio.duration) ? currentAudio.duration : 10);
  }
  syncDemoUI();
}

function playTrack(trackId, preserveRatio = null) {
  const entry = getOrCreateAudioEntry(trackId);
  if (!entry) return;

  // Pause previous audio if different
  if (currentAudio && currentAudio !== entry.audio) {
    currentAudio.pause();
  }

  currentAudio = entry.audio;
  demoState.currentTrackId = trackId;
  connectToAnalyser(entry);

  const startPlayback = () => {
    if (preserveRatio !== null && Number.isFinite(entry.audio.duration) && entry.audio.duration > 0) {
      const targetTime = Math.min(Math.max(0, entry.audio.duration - 0.12), preserveRatio * entry.audio.duration);
      entry.audio.currentTime = targetTime;
    }
    entry.audio.play().then(() => {
      demoState.isPlaying = true;
      isVisualizerActive = true;
      syncDemoUI();
    }).catch((err) => {
      console.warn('Audio playback error:', err);
      demoState.isPlaying = false;
      isVisualizerActive = false;
      syncDemoUI();
    });
  };

  if (preserveRatio !== null && entry.audio.readyState < 1) {
    entry.audio.addEventListener('loadedmetadata', startPlayback, { once: true });
    entry.audio.load();
  } else {
    startPlayback();
  }
}

function getCurrentProgressRatio() {
  if (!currentAudio || !Number.isFinite(currentAudio.duration) || currentAudio.duration <= 0) {
    return null;
  }
  const ratio = currentAudio.currentTime / currentAudio.duration;
  return ratio > 0.01 && ratio < 0.98 ? ratio : 0;
}

function syncDemoUI() {
  const activeTrackId = getActiveTrackId();
  const activeMeta = PRESET_META[activeTrackId];
  const presetId = demoState.selectedPreset[demoState.source];
  const presetMeta = PRESET_META[presetId];

  // Source tabs
  document.querySelectorAll('.demo-source-tab').forEach((tab) => {
    const isActive = tab.getAttribute('data-source') === demoState.source;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  // Panels
  document.querySelectorAll('.demo-panel').forEach((panel) => {
    const isActive = panel.getAttribute('data-panel') === demoState.source;
    panel.classList.toggle('active', isActive);
    panel.hidden = !isActive;
  });

  // Play/Pause button
  const playBtn = document.getElementById('demoPlayBtn');
  if (playBtn) {
    playBtn.classList.toggle('is-playing', demoState.isPlaying);
    const iconPlay = playBtn.querySelector('.icon-play');
    const iconPause = playBtn.querySelector('.icon-pause');
    if (iconPlay) iconPlay.style.display = demoState.isPlaying ? 'none' : 'block';
    if (iconPause) iconPause.style.display = demoState.isPlaying ? 'block' : 'none';
  }

  // A/B buttons
  const origBtn = document.getElementById('demoBtnOriginal');
  const presetBtn = document.getElementById('demoBtnPreset');
  const origLabel = document.getElementById('demoOriginalLabel');
  const presetLabel = document.getElementById('demoPresetLabel');

  if (origBtn) origBtn.classList.toggle('active', demoState.mode === 'original');
  if (presetBtn) presetBtn.classList.toggle('active', demoState.mode === 'preset');
  if (origLabel) {
    origLabel.textContent = demoState.source === 'male' ? '👨 Оригинал' : '👩 Оригинал';
  }
  if (presetLabel && presetMeta) {
    presetLabel.textContent = `${presetMeta.emoji} ${presetMeta.name}`;
  }

  // Now playing info
  const nowTitle = document.getElementById('demoNowTitle');
  const nowDesc = document.getElementById('demoNowDesc');
  if (nowTitle && activeMeta) {
    nowTitle.textContent = `${activeMeta.emoji} ${activeMeta.name} · ${activeMeta.tag}`;
  }
  if (nowDesc && activeMeta) {
    nowDesc.textContent = activeMeta.desc;
  }

  // Preset chips highlight
  document.querySelectorAll('.demo-preset-chip').forEach((chip) => {
    const pid = chip.getAttribute('data-preset');
    const chipSource = chip.getAttribute('data-source');
    const isSelected = chipSource === demoState.source && pid === presetId;
    const isPlayingChip = demoState.isPlaying && demoState.mode === 'preset' && isSelected;
    chip.classList.toggle('is-selected', isSelected);
    chip.classList.toggle('is-playing', isPlayingChip);
  });
}

function initVoiceDemoStudio() {
  const playBtn = document.getElementById('demoPlayBtn');
  const origBtn = document.getElementById('demoBtnOriginal');
  const presetBtn = document.getElementById('demoBtnPreset');
  const waveWrap = document.getElementById('demoWaveformWrap');

  if (!playBtn) return;

  // Source scenario tabs
  document.querySelectorAll('.demo-source-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const nextSource = tab.getAttribute('data-source');
      if (!nextSource || nextSource === demoState.source) return;
      stopDemoAudio(true);
      demoState.source = nextSource;
      demoState.mode = 'preset';
      syncDemoUI();
    });
  });

  // Main Play / Pause
  playBtn.addEventListener('click', () => {
    const trackId = getActiveTrackId();
    if (demoState.isPlaying && demoState.currentTrackId === trackId) {
      stopDemoAudio(false);
    } else {
      playTrack(trackId, null);
    }
  });

  // A/B Original toggle (seamless switch at same timestamp)
  if (origBtn) {
    origBtn.addEventListener('click', () => {
      const ratio = demoState.isPlaying ? getCurrentProgressRatio() : null;
      const wasOriginalPlaying = demoState.isPlaying && demoState.mode === 'original';
      demoState.mode = 'original';
      if (wasOriginalPlaying) {
        stopDemoAudio(false);
      } else {
        playTrack(getActiveTrackId(), ratio);
      }
      syncDemoUI();
    });
  }

  // A/B Preset toggle (seamless switch at same timestamp)
  if (presetBtn) {
    presetBtn.addEventListener('click', () => {
      const ratio = demoState.isPlaying ? getCurrentProgressRatio() : null;
      const wasPresetPlaying = demoState.isPlaying && demoState.mode === 'preset';
      demoState.mode = 'preset';
      if (wasPresetPlaying) {
        stopDemoAudio(false);
      } else {
        playTrack(getActiveTrackId(), ratio);
      }
      syncDemoUI();
    });
  }

  // Preset chip clicks
  document.querySelectorAll('.demo-preset-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const pid = chip.getAttribute('data-preset');
      const chipSource = chip.getAttribute('data-source');
      if (!pid || !chipSource) return;

      const isSameActive =
        demoState.source === chipSource &&
        demoState.mode === 'preset' &&
        demoState.selectedPreset[chipSource] === pid;

      if (isSameActive && demoState.isPlaying) {
        stopDemoAudio(false);
        return;
      }

      const ratio =
        demoState.source === chipSource && demoState.isPlaying
          ? getCurrentProgressRatio()
          : 0;

      demoState.source = chipSource;
      demoState.selectedPreset[chipSource] = pid;
      demoState.mode = 'preset';
      syncDemoUI();
      playTrack(pid, ratio);
    });
  });

  // Clickable seekbar on waveform
  if (waveWrap) {
    waveWrap.addEventListener('click', (e) => {
      const rect = waveWrap.getBoundingClientRect();
      const clickRatio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const trackId = getActiveTrackId();

      if (currentAudio && demoState.currentTrackId === trackId && Number.isFinite(currentAudio.duration) && currentAudio.duration > 0) {
        currentAudio.currentTime = clickRatio * currentAudio.duration;
        updateProgressUI(currentAudio.currentTime, currentAudio.duration);
        if (!demoState.isPlaying) {
          playTrack(trackId, clickRatio);
        }
      } else {
        playTrack(trackId, clickRatio);
      }
    });
  }

  syncDemoUI();
}

// ==========================================================================
// 2. Live Canvas Waveform FFT Visualizer
// ==========================================================================
function initWaveformVisualizer() {
  const canvas = document.getElementById('waveformCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    if (!canvas.parentElement) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    const nextW = Math.max(1, Math.floor(rect.width));
    const nextH = Math.max(1, Math.floor(rect.height || 64));
    if (canvas.width !== nextW) canvas.width = nextW;
    if (canvas.height !== nextH) canvas.height = nextH;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
    new ResizeObserver(resizeCanvas).observe(canvas.parentElement);
  }

  let phase = 0;
  const dataArray = new Uint8Array(32);

  function renderWave() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const width = canvas.width;
    const height = canvas.height;
    const centerY = height / 2;

    const barCount = Math.max(24, Math.floor(width / 6));
    let realFreqSum = 0;

    if (analyserNode && isVisualizerActive) {
      try {
        analyserNode.getByteFrequencyData(dataArray);
        for (let j = 0; j < dataArray.length; j++) {
          realFreqSum += dataArray[j];
        }
      } catch (e) {}
    }

    const freqBoost = realFreqSum > 0 ? (realFreqSum / dataArray.length) / 5.5 : (isVisualizerActive ? 22 : 16);

    for (let i = 0; i < barCount; i++) {
      const x = i * (width / barCount);
      const progress = i / barCount;

      let barHeight;
      if (isVisualizerActive && realFreqSum > 0) {
        const freqIndex = Math.floor(progress * (dataArray.length - 1));
        const val = dataArray[freqIndex] || 18;
        barHeight = Math.max(4, (val / 255) * (height * 0.82));
      } else {
        // Static/idle sculpted waveform silhouette
        const env = Math.sin(progress * Math.PI);
        const wave = Math.sin(progress * Math.PI * 7 + phase) * Math.cos(progress * Math.PI * 3);
        barHeight = Math.max(4, (Math.abs(wave) * freqBoost + 4) * (0.45 + 0.55 * env));
      }

      const grad = ctx.createLinearGradient(0, centerY - barHeight / 2, 0, centerY + barHeight / 2);
      if (demoState.mode === 'original') {
        grad.addColorStop(0, '#94a3b8');
        grad.addColorStop(1, '#475569');
      } else {
        grad.addColorStop(0, '#00d2ff');
        grad.addColorStop(0.5, '#7928ca');
        grad.addColorStop(1, '#ff007a');
      }

      ctx.fillStyle = grad;
      ctx.fillRect(x, centerY - barHeight / 2, 3, barHeight);
    }

    phase += isVisualizerActive ? 0.1 : 0.015;
    requestAnimationFrame(renderWave);
  }

  renderWave();
}

// ==========================================================================
// 3. FAQ Accordion Logic
// ==========================================================================
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      faqItems.forEach((i) => {
        i.classList.remove('active');
        const a = i.querySelector('.faq-answer');
        if (a) a.style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

// ==========================================================================
// 4. Sticky Mobile CTA Bar
// ==========================================================================
function setMenuOpen(isOpen) {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const siteNav = document.getElementById('siteNav');
  if (!hamburgerBtn || !siteNav) return;

  siteNav.classList.toggle('is-open', isOpen);
  hamburgerBtn.classList.toggle('is-active', isOpen);
  hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  document.body.classList.toggle('menu-open', isOpen);
}

function initStickyMobileCta() {
  const stickyBar = document.querySelector('.sticky-mobile-cta');
  if (!stickyBar) return;

  const updateStickyBar = () => {
    const shouldShow = window.scrollY > 400 && window.innerWidth <= 768;
    stickyBar.classList.toggle('is-visible', shouldShow);
    stickyBar.hidden = !shouldShow;
    document.body.classList.toggle('has-sticky-cta', shouldShow);
  };

  updateStickyBar();
  window.addEventListener('scroll', updateStickyBar, { passive: true });
  window.addEventListener('resize', updateStickyBar);
}

// ==========================================================================
// 5. Responsive Hamburger Menu Logic
// ==========================================================================
function initHamburgerMenu() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const siteNav = document.getElementById('siteNav');
  if (!hamburgerBtn || !siteNav) return;

  hamburgerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setMenuOpen(!siteNav.classList.contains('is-open'));
  });

  siteNav.querySelectorAll('.nav-link, .mobile-nav-cta a').forEach((link) => {
    link.addEventListener('click', () => {
      setMenuOpen(false);
    });
  });

  document.addEventListener('click', (e) => {
    if (!siteNav.contains(e.target) && !hamburgerBtn.contains(e.target)) {
      setMenuOpen(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1120) {
      setMenuOpen(false);
    }
  });
}

// ==========================================================================
// 6. Articles grid — cards link to static /articles/{id}/
// ==========================================================================
function initArticlesGrid() {
  if (window.location.hash && window.location.hash.startsWith('#article-')) {
    const id = window.location.hash.replace('#article-', '');
    if (/^[a-z0-9-]+$/.test(id)) {
      window.location.replace('/articles/' + id + '/');
      return;
    }
  }

  const container = document.getElementById('articlesGrid');
  if (!container || typeof ARTICLES_DATA === 'undefined') return;
  if (container.children.length > 0) return;

  container.innerHTML = ARTICLES_DATA.map((article) => `
      <a class="article-card" href="/articles/${article.id}/">
        <div class="article-card-header">
          <span class="article-badge" style="background: ${article.badgeGradient}">${article.icon} ${article.category}</span>
          <span class="article-read-time">${article.readTime}</span>
        </div>
        <h3 class="article-card-title">${article.title}</h3>
        <p class="article-card-desc">${article.summary}</p>
        <div class="article-card-footer">
          <span class="article-date">${article.date}</span>
          <span class="btn-read-article">Читать статью</span>
        </div>
      </a>
    `).join('');
}

// ==========================================================================
// 7. Gamified Referral Calculator
// ==========================================================================
function initReferralCalculator() {
  const slider = document.getElementById('refFriendsSlider');
  const badge = document.getElementById('refFriendsBadge');
  const resGen = document.getElementById('refResGenerations');
  const resMoney = document.getElementById('refResMoney');
  const resFriends = document.getElementById('refResFriends');

  if (!slider) return;

  function formatPlural(n, one, two, five) {
    const t = Math.abs(n) % 100;
    const n1 = t % 10;
    if (t > 10 && t < 20) return five;
    if (n1 > 1 && n1 < 5) return two;
    if (n1 === 1) return one;
    return five;
  }

  function update() {
    const val = parseInt(slider.value, 10) || 1;
    const friendsText = `${val} ${formatPlural(val, 'друг', 'друга', 'друзей')}`;
    const generations = val * 5;
    const money = Math.round(generations * 2.45);

    if (badge) badge.textContent = friendsText;
    if (resGen) resGen.textContent = `+${generations}`;
    if (resMoney) resMoney.textContent = `~${money} ₽`;
    if (resFriends) resFriends.textContent = `${val} ${formatPlural(val, 'человек', 'человека', 'человек')}`;
  }

  slider.addEventListener('input', update);
  update();
}
