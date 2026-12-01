/**
 * 🎙️ Изменение Голоса | Voice Changer — Interactive JavaScript
 * Real Audio Player (19 converted presets), Web Audio API FFT Waveform Visualizer & UI Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  initHamburgerMenu();
  initRealAudioPlayer();
  initCategoryFilters();
  initComparisonToggle();
  initFaqAccordion();
  initStickyMobileCta();
  initWaveformVisualizer();
  initArticlesGrid();
  initReferralCalculator();
});

// ==========================================================================
// 1. Real Audio Player & Web Audio API Analyzer
// ==========================================================================
let currentAudio = null;
let currentPlayingPresetId = null;
let audioCtx = null;
let analyserNode = null;
let audioSourceNode = null;
let isVisualizerActive = false;

// Map of all 18 voice presets + original
const AUDIO_PATHS = {
  // Female
  girl_alisa: 'assets/audio/girl_alisa.mp3',
  girl_mia: 'assets/audio/girl_mia.mp3',
  girl_victoria: 'assets/audio/girl_victoria.mp3',
  girl_kira: 'assets/audio/girl_kira.mp3',
  girl_eva: 'assets/audio/girl_eva.mp3',

  // Male
  man_maxim: 'assets/audio/man_maxim.mp3',
  man_artem: 'assets/audio/man_artem.mp3',
  man_dmitry: 'assets/audio/man_dmitry.mp3',
  man_mark: 'assets/audio/man_mark.mp3',
  man_viktor: 'assets/audio/man_viktor.mp3',

  // Original & Effects
  original: 'assets/audio/original.mp3',
  child: 'assets/audio/child.mp3',
  chipmunk: 'assets/audio/chipmunk.mp3',
  robot: 'assets/audio/robot.mp3',
  monster: 'assets/audio/monster.mp3',
  radio: 'assets/audio/radio.mp3',
  alien: 'assets/audio/alien.mp3',
  speed: 'assets/audio/speed.mp3',
  slowed_reverb: 'assets/audio/slowed_reverb.mp3',
};

function getAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();
    analyserNode = audioCtx.createAnalyser();
    analyserNode.fftSize = 64;
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function stopCurrentAudio() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  document.querySelectorAll('.preset-card').forEach(card => card.classList.remove('is-playing'));
  document.querySelectorAll('.toggle-switch-btn').forEach(btn => btn.classList.remove('is-playing'));
  currentPlayingPresetId = null;
  isVisualizerActive = false;
}

function playPresetSound(presetId) {
  const audioSrc = AUDIO_PATHS[presetId];
  if (!audioSrc) return;

  // Toggle if clicked again
  if (currentPlayingPresetId === presetId && currentAudio && !currentAudio.paused) {
    stopCurrentAudio();
    return;
  }

  stopCurrentAudio();
  currentPlayingPresetId = presetId;
  isVisualizerActive = true;

  // UI Active state
  const card = document.querySelector(`.preset-card[data-preset="${presetId}"]`);
  if (card) card.classList.add('is-playing');

  const toggleBtn = document.querySelector(`.toggle-switch-btn[data-target="${presetId}"]`);
  if (toggleBtn) toggleBtn.classList.add('is-playing');

  // Create new HTML5 Audio
  const audio = new Audio(audioSrc);
  currentAudio = audio;

  // Hook into Web Audio Analyser for live frequency spectrum
  try {
    const ctx = getAudioContext();
    if (ctx) {
      // Connect to analyser node (safe cross-browser)
      const source = ctx.createMediaElementSource(audio);
      source.connect(analyserNode);
      analyserNode.connect(ctx.destination);
    }
  } catch (e) {
    // If MediaElementSource already connected or CORS, fallback gracefully
  }

  audio.play().then(() => {
    isVisualizerActive = true;
  }).catch(err => {
    console.warn("Audio playback error:", err);
  });

  audio.onended = () => {
    if (currentPlayingPresetId === presetId) {
      stopCurrentAudio();
    }
  };

  audio.onerror = () => {
    stopCurrentAudio();
  };
}

function initRealAudioPlayer() {
  document.querySelectorAll('.preset-card').forEach(card => {
    card.addEventListener('click', () => {
      const presetId = card.getAttribute('data-preset');
      if (presetId) {
        playPresetSound(presetId);
      }
    });
  });
}

// ==========================================================================
// 2. Category Filtering & Collapsible Showcase
// ==========================================================================
let isVoicesExpanded = false;
const INITIAL_VISIBLE_COUNT = 6;

function updateVoiceCardsVisibility() {
  const activeTab = document.querySelector('.tab-btn.active');
  const filter = activeTab ? activeTab.getAttribute('data-filter') : 'all';
  const cards = document.querySelectorAll('.preset-card');
  const expandWrapper = document.getElementById('voicesExpandWrapper');
  const fadeOverlay = document.getElementById('voicesGridFade');
  const toggleBtn = document.getElementById('toggleVoicesBtn');

  let matchIndex = 0;

  cards.forEach(card => {
    const category = card.getAttribute('data-category');
    const matchesFilter = (filter === 'all' || category === filter);

    if (!matchesFilter) {
      card.style.display = 'none';
      card.style.opacity = '0';
    } else {
      if (filter === 'all' && !isVoicesExpanded && matchIndex >= INITIAL_VISIBLE_COUNT) {
        card.style.display = 'none';
        card.style.opacity = '0';
      } else {
        card.style.display = 'flex';
        card.style.opacity = '1';
      }
      matchIndex++;
    }
  });

  if (expandWrapper && toggleBtn) {
    if (filter === 'all') {
      expandWrapper.style.display = 'flex';
      if (fadeOverlay) {
        fadeOverlay.style.display = isVoicesExpanded ? 'none' : 'block';
      }
      const btnText = toggleBtn.querySelector('.expand-btn-text');
      const btnIcon = toggleBtn.querySelector('.expand-btn-icon');
      if (isVoicesExpanded) {
        if (btnText) btnText.textContent = 'Свернуть каталог';
        if (btnIcon) btnIcon.style.transform = 'rotate(180deg)';
        toggleBtn.setAttribute('aria-expanded', 'true');
      } else {
        if (btnText) btnText.textContent = '🎧 Показать все 18 голосов и эффектов';
        if (btnIcon) btnIcon.style.transform = 'rotate(0deg)';
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    } else {
      expandWrapper.style.display = 'none';
      if (fadeOverlay) fadeOverlay.style.display = 'none';
    }
  }
}

function initCategoryFilters() {
  const tabs = document.querySelectorAll('.tab-btn');
  const toggleBtn = document.getElementById('toggleVoicesBtn');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      updateVoiceCardsVisibility();
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      isVoicesExpanded = !isVoicesExpanded;
      updateVoiceCardsVisibility();
      if (!isVoicesExpanded) {
        const voicesSection = document.getElementById('voices');
        if (voicesSection) {
          voicesSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

  updateVoiceCardsVisibility();
}

// ==========================================================================
// 3. Before / After Interactive Comparison Widget
// ==========================================================================
function initComparisonToggle() {
  const toggleBtns = document.querySelectorAll('.toggle-switch-btn');
  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.getAttribute('data-target'); // 'original' or 'girl_alisa'
      playPresetSound(target);
    });
  });
}

// ==========================================================================
// 4. Live Canvas Waveform FFT Visualizer
// ==========================================================================
function initWaveformVisualizer() {
  const canvas = document.getElementById('waveformCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = 90;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  let phase = 0;
  const dataArray = new Uint8Array(32);

  function renderWave() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const width = canvas.width;
    const height = canvas.height;
    const centerY = height / 2;

    const barCount = Math.floor(width / 6);
    let realFreqSum = 0;

    if (analyserNode && isVisualizerActive) {
      try {
        analyserNode.getByteFrequencyData(dataArray);
        for (let j = 0; j < dataArray.length; j++) {
          realFreqSum += dataArray[j];
        }
      } catch (e) {}
    }

    const freqBoost = realFreqSum > 0 ? (realFreqSum / dataArray.length) / 5 : (isVisualizerActive ? 25 : 4);

    for (let i = 0; i < barCount; i++) {
      const x = i * 6;
      const progress = i / barCount;
      
      let barHeight;
      if (isVisualizerActive && realFreqSum > 0) {
        const freqIndex = Math.floor((i / barCount) * (dataArray.length - 1));
        const val = dataArray[freqIndex] || 20;
        barHeight = Math.max(5, (val / 255) * (height * 0.85));
      } else {
        const wave = Math.sin(progress * Math.PI * 4 + phase) * Math.cos(progress * Math.PI * 2);
        barHeight = Math.max(4, Math.abs(wave) * freqBoost + (isVisualizerActive ? Math.random() * 6 : 2));
      }

      // Gradient color (Cyan to Magenta)
      const grad = ctx.createLinearGradient(0, centerY - barHeight / 2, 0, centerY + barHeight / 2);
      grad.addColorStop(0, '#00d2ff');
      grad.addColorStop(0.5, '#7928ca');
      grad.addColorStop(1, '#ff007a');

      ctx.fillStyle = grad;
      ctx.fillRect(x, centerY - barHeight / 2, 3.5, barHeight);
    }

    phase += isVisualizerActive ? 0.12 : 0.02;
    requestAnimationFrame(renderWave);
  }

  renderWave();
}

// ==========================================================================
// 5. FAQ Accordion Logic
// ==========================================================================
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      faqItems.forEach(i => {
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
// 6. Sticky Mobile CTA Bar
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
// 7. Responsive Hamburger Menu Logic
// ==========================================================================
function initHamburgerMenu() {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const siteNav = document.getElementById('siteNav');
  if (!hamburgerBtn || !siteNav) return;

  hamburgerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setMenuOpen(!siteNav.classList.contains('is-open'));
  });

  // Close when clicking any nav link
  siteNav.querySelectorAll('.nav-link, .mobile-nav-cta a').forEach(link => {
    link.addEventListener('click', () => {
      setMenuOpen(false);
    });
  });

  // Close when clicking outside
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
// 8. Articles grid — cards link to static /articles/{id}/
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
// 9. Gamified Referral Calculator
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
    // 20 generations cost 49 ₽ (~2.45 ₽ per generation)
    const money = Math.round(generations * 2.45);

    if (badge) badge.textContent = friendsText;
    if (resGen) resGen.textContent = `+${generations}`;
    if (resMoney) resMoney.textContent = `~${money} ₽`;
    if (resFriends) resFriends.textContent = `${val} ${formatPlural(val, 'человек', 'человека', 'человек')}`;
  }

  slider.addEventListener('input', update);
  update();
}
