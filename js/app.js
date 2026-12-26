import { CATEGORIES, MAIN_QUESTIONS, FAST_MONEY_SETS } from './questions.js';
import {
  createInitialState,
  startGame,
  buzzIn,
  resetBuzz,
  submitTextGuess,
  applyAnswerDecision,
  choosePlayOrPass,
  advanceAfterRound,
  swapCurrentQuestion,
  skipToGameOver,
  startFastMoney,
  submitFastMoneyGuess,
  passFastMoneyQuestion,
  finishFastMoneyTurnOnTimeout,
  startFastMoneyPlayer2,
  revealNextFastMoneyCell,
  getFastMoneyRevealedTotal,
  adjustTeamScore,
  setGameMode
} from './engine.js';
import { sound } from './sound.js';
import { ConfettiEngine } from './confetti.js';

const CUSTOM_Q_KEY = 'family-feud-custom-questions-v1';
const CHANNEL_NAME = 'family-feud-sync-v1';

const FUN_TEAM_PAIRS = [
  ['The Legends', 'The Wildcards'],
  ['Couch Potatoes', 'Snack Attackers'],
  ['Early Birds', 'Night Owls'],
  ['Team Pineapple', 'Team Pepperoni'],
  ['Loud Laughers', 'Secret Geniuses'],
  ['Tinsel Titans', 'Jingle Jammers'],
  ['The Champs', 'The Underdogs'],
  ['Team Gravity', 'Team Chaos']
];

const $ = id => document.getElementById(id);

let state = createInitialState();
let customQuestions = loadCustomQuestions();
let selectedMode = 'auto';
let selectedPreset = 'classic';
let selectedCategories = new Set(CATEGORIES.map(c => c.id));
let hideTvSpoilers = false;
let tvMode = false;
let lastRenderedBoardKey = null;
let lastProcessedEventId = 0;
let strikeTimer = null;
let fmTimerInterval = null;
let fmSecondsLeft = 0;
let fmTimerPaused = false;
let fmSelectedSet = 0;
let fmTimed = true;
let feedbackState = null; // { text, tone }
let deferredInstallPrompt = null;
let wakeLockSentinel = null;

const confetti = new ConfettiEngine($('confetti-canvas'));
const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(CHANNEL_NAME) : null;

// ==================== INITIALIZATION & PWA ====================

function init() {
  if (customQuestions.length > 0) {
    selectedCategories.add('custom');
  }
  initPwaSupport();
  renderCategoryGrid();
  updateCustomQList();
  bindLobbyEvents();
  bindTopbarEvents();
  bindModalEvents();
  bindKeyboardShortcuts();
  bindBroadcastChannel();
  renderAll();
}

function isRunningAsPwa() {
  return (
    window.matchMedia?.('(display-mode: fullscreen)')?.matches ||
    window.matchMedia?.('(display-mode: standalone)')?.matches ||
    window.navigator.standalone === true
  );
}

function initPwaSupport() {
  // Register offline-capable service worker for full-screen saved PWA support
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  const standalone = isRunningAsPwa();
  document.body.classList.toggle('pwa-standalone', standalone);

  // If iOS saved PWA (fullscreen API unsupported because app is already edge-to-edge full screen), hide redundant Fullscreen button
  const canFullscreen = Boolean(
    document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen
  );
  if (standalone && !canFullscreen) {
    $('btn-fullscreen')?.classList.add('hidden');
    $('btn-tv-fullscreen')?.classList.add('hidden');
  }

  // Capture Android/Desktop Chrome/Edge Install PWA prompt
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredInstallPrompt = e;
    $('btn-install-pwa')?.classList.remove('hidden');
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    $('btn-install-pwa')?.classList.add('hidden');
    document.body.classList.add('pwa-standalone');
  });

  // Re-acquire Screen Wake Lock when returning to the app during gameplay
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && state.phase !== 'setup') {
      acquireWakeLock();
    }
  });
}

async function acquireWakeLock() {
  if (!('wakeLock' in navigator) || wakeLockSentinel) return;
  try {
    wakeLockSentinel = await navigator.wakeLock.request('screen');
    wakeLockSentinel.addEventListener('release', () => {
      wakeLockSentinel = null;
    });
  } catch {
    // Ignore unsupported or battery-saver rejections
  }
}

async function releaseWakeLock() {
  if (!wakeLockSentinel) return;
  try {
    await wakeLockSentinel.release();
  } catch {
    // Ignore
  }
  wakeLockSentinel = null;
}

function loadCustomQuestions() {
  try {
    const raw = localStorage.getItem(CUSTOM_Q_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCustomQuestions() {
  try {
    localStorage.setItem(CUSTOM_Q_KEY, JSON.stringify(customQuestions));
  } catch {
    // Ignore storage quota errors
  }
}

function broadcastState() {
  if (!channel) return;
  try {
    channel.postMessage({ type: 'STATE_SYNC', state });
  } catch {
    // Ignore serialization errors
  }
}

function bindBroadcastChannel() {
  if (!channel) return;
  channel.onmessage = evt => {
    const msg = evt.data;
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'REQUEST_STATE') {
      broadcastState();
      return;
    }
    if (msg.type === 'HOST_ACTION') {
      handleRemoteHostAction(msg.action, msg.payload || {});
    }
  };
}

function handleRemoteHostAction(action, payload) {
  switch (action) {
    case 'buzz':
      buzzIn(state, payload.teamId);
      break;
    case 'reset_buzz':
      resetBuzz(state);
      break;
    case 'reveal':
      applyAnswerDecision(state, payload.index);
      break;
    case 'strike':
      applyAnswerDecision(state, -1);
      break;
    case 'play_or_pass':
      choosePlayOrPass(state, payload.decision);
      break;
    case 'reveal_all':
      revealRemainingAnimated();
      return;
    case 'next_round':
      advanceAfterRound(state);
      break;
    case 'swap_question':
      swapCurrentQuestion(state);
      break;
    case 'adjust_score':
      adjustTeamScore(state, payload.teamId, payload.delta);
      break;
    case 'hide_tv_spoilers':
      hideTvSpoilers = Boolean(payload.hide);
      break;
    case 'sfx':
      if (payload.kind === 'ding') sound.ding();
      if (payload.kind === 'strike') {
        sound.strike();
        showStrikeOverlay(1);
      }
      if (payload.kind === 'fanfare') {
        sound.roundWin();
        confetti.burst(90, false);
      }
      return;
    case 'fm_reveal_next':
      revealNextFastMoneyCell(state);
      break;
    case 'skip_game_over':
      skipToGameOver(state);
      break;
    default:
      return;
  }
  onStateUpdated();
}

// ==================== LOBBY BINDINGS ====================

function renderCategoryGrid() {
  const grid = $('category-grid');
  const counts = {};
  MAIN_QUESTIONS.forEach(q => {
    counts[q.category] = (counts[q.category] || 0) + 1;
  });

  const allCats = [...CATEGORIES];
  if (customQuestions.length > 0) {
    allCats.push({
      id: 'custom',
      name: 'Your Custom Pack',
      icon: '✨',
      description: 'Family inside-joke questions'
    });
    counts.custom = customQuestions.length;
  }

  grid.innerHTML = allCats.map(cat => {
    const isSelected = selectedCategories.has(cat.id);
    const count = counts[cat.id] || 0;
    return `
      <button type="button" class="cat-chip ${isSelected ? 'selected' : ''}" data-cat="${cat.id}">
        <span class="cat-icon">${cat.icon}</span>
        <span>
          <span class="cat-name">${escapeHtml(cat.name)}</span>
          <span class="cat-count">${count} surveys</span>
        </span>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('.cat-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.cat;
      if (selectedCategories.has(id)) {
        if (selectedCategories.size > 1) {
          selectedCategories.delete(id);
        }
      } else {
        selectedCategories.add(id);
      }
      renderCategoryGrid();
    });
  });

  const totalPool = MAIN_QUESTIONS.filter(q => selectedCategories.has(q.category)).length
    + (selectedCategories.has('custom') ? customQuestions.length : 0);
  $('pool-summary').textContent = `${totalPool} survey questions ready`;
  $('custom-q-count').textContent = String(customQuestions.length);
}

function bindLobbyEvents() {
  $('btn-random-teams').addEventListener('click', () => {
    const pair = FUN_TEAM_PAIRS[Math.floor(Math.random() * FUN_TEAM_PAIRS.length)];
    $('input-team1').value = pair[0];
    $('input-team2').value = pair[1];
    sound.softBlip();
  });

  $('mode-selector').querySelectorAll('.choice-card').forEach(card => {
    card.addEventListener('click', () => {
      selectedMode = card.dataset.mode;
      $('mode-selector').querySelectorAll('.choice-card').forEach(c => {
        c.classList.toggle('selected', c.dataset.mode === selectedMode);
      });
    });
  });

  $('preset-selector').querySelectorAll('.choice-card').forEach(card => {
    card.addEventListener('click', () => {
      selectedPreset = card.dataset.preset;
      $('preset-selector').querySelectorAll('.choice-card').forEach(c => {
        c.classList.toggle('selected', c.dataset.preset === selectedPreset);
      });
    });
  });

  $('btn-start-game').addEventListener('click', () => {
    sound.ensureContext();
    const team1Name = $('input-team1').value.trim() || 'Team Gold';
    const team2Name = $('input-team2').value.trim() || 'Team Royal';
    // On short landscape devices, start with Host Key collapsed so the board is unobstructed
    hideTvSpoilers = window.innerHeight < 560;
    feedbackState = null;
    lastRenderedBoardKey = null;
    stopFastMoneyTimer();

    state = startGame(
      {
        mode: selectedMode,
        preset: selectedPreset,
        selectedCategories: [...selectedCategories],
        team1Name,
        team2Name
      },
      customQuestions
    );
    acquireWakeLock();
    sound.roundWin();
    onStateUpdated();
  });
}

function setTvMode(enabled) {
  tvMode = Boolean(enabled);
  document.body.classList.toggle('tv-mode', tvMode);
  $('tv-floating-bar').classList.toggle('hidden', !tvMode);
  $('btn-tv-mode')?.classList.toggle('active', tvMode);
  if (tvMode) {
    hideTvSpoilers = true;
  }
  renderHostTray();
}

function syncSoundButtons() {
  const muted = sound.muted;
  $('btn-toggle-sound').textContent = muted ? '🔇 Muted' : '🔊 Sound';
  $('btn-tv-sound').textContent = muted ? '🔇' : '🔊';
}

function bindTopbarEvents() {
  $('brand-home-btn').addEventListener('click', () => {
    if (state.phase !== 'setup') {
      if (confirm('Return to Setup Lobby? Current scores will be reset.')) {
        returnToLobby();
      }
    }
  });

  $('btn-install-pwa')?.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    try {
      await deferredInstallPrompt.userChoice;
    } catch {
      // Ignore
    }
    deferredInstallPrompt = null;
    $('btn-install-pwa').classList.add('hidden');
  });

  const handleSoundToggle = () => {
    sound.setMuted(!sound.muted);
    syncSoundButtons();
    if (!sound.muted) sound.softBlip();
  };

  $('btn-toggle-sound').addEventListener('click', handleSoundToggle);
  $('btn-tv-sound').addEventListener('click', handleSoundToggle);

  $('btn-tv-mode').addEventListener('click', () => {
    setTvMode(!tvMode);
  });

  $('btn-exit-tv').addEventListener('click', () => {
    setTvMode(false);
  });

  $('btn-tv-fullscreen').addEventListener('click', toggleFullscreen);

  $('btn-toggle-mode').addEventListener('click', () => {
    const next = state.mode === 'auto' ? 'host' : 'auto';
    setGameMode(state, next);
    onStateUpdated();
  });

  $('btn-host-remote').addEventListener('click', () => {
    setGameMode(state, 'host');
    hideTvSpoilers = true;
    const win = window.open('host.html', 'FamilyFeudHostRemote', 'width=560,height=780,resizable=yes,scrollbars=yes');
    if (win) {
      setTimeout(broadcastState, 350);
    } else {
      alert('Pop-up blocked! Allow pop-ups for this site, or open host.html in another tab.');
    }
    onStateUpdated();
  });

  $('btn-swap-q').addEventListener('click', () => {
    swapCurrentQuestion(state);
    feedbackState = { text: 'Swapped to a fresh survey question!', tone: 'info' };
    onStateUpdated();
  });

  $('btn-score-modal').addEventListener('click', () => {
    renderScoreAdjustModal();
    $('modal-scores').classList.remove('hidden');
  });

  $('btn-shortcuts').addEventListener('click', () => {
    $('modal-shortcuts').classList.remove('hidden');
  });

  $('btn-fullscreen').addEventListener('click', toggleFullscreen);

  $('btn-new-game').addEventListener('click', () => {
    if (confirm('Start a brand new game and return to Setup?')) {
      returnToLobby();
    }
  });
}

function returnToLobby() {
  stopFastMoneyTimer();
  setTvMode(false);
  releaseWakeLock();
  state = createInitialState({
    mode: selectedMode,
    preset: selectedPreset,
    team1Name: $('input-team1').value.trim() || 'Team Gold',
    team2Name: $('input-team2').value.trim() || 'Team Royal'
  });
  lastRenderedBoardKey = null;
  feedbackState = null;
  onStateUpdated();
}

function toggleFullscreen() {
  const docEl = document.documentElement;
  const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
  if (!fsEl) {
    const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen;
    if (req) {
      Promise.resolve(req.call(docEl))
        .then(() => {
          screen.orientation?.lock?.('landscape').catch(() => {});
        })
        .catch(() => {});
    }
  } else {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    exit?.call(document)?.catch?.(() => {});
  }
}

// ==================== MODALS & CUSTOM QUESTIONS ====================

function bindModalEvents() {
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      $(btn.dataset.closeModal).classList.add('hidden');
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) backdrop.classList.add('hidden');
    });
  });

  $('btn-custom-questions').addEventListener('click', () => {
    updateCustomQList();
    $('modal-custom').classList.remove('hidden');
  });

  $('custom-q-form').addEventListener('submit', e => {
    e.preventDefault();
    const prompt = $('cq-prompt').value.trim();
    const rawLines = $('cq-answers').value.split('\n').map(l => l.trim()).filter(Boolean);
    const answers = [];
    rawLines.forEach((line, i) => {
      const parts = line.split('|');
      const text = (parts[0] || '').trim();
      const pts = parseInt(parts[1], 10);
      if (text) {
        answers.push({
          text,
          points: Number.isFinite(pts) && pts > 0 ? pts : Math.max(5, 35 - i * 6),
          aliases: []
        });
      }
    });

    if (!prompt || answers.length < 2) {
      alert('Please enter a question and at least 2 answers (one per line).');
      return;
    }

    answers.sort((a, b) => b.points - a.points);
    customQuestions.push({
      id: `custom-${Date.now()}`,
      category: 'custom',
      alwaysInclude: true,
      prompt,
      answers: answers.slice(0, 8)
    });
    selectedCategories.add('custom');
    saveCustomQuestions();
    $('cq-prompt').value = '';
    $('cq-answers').value = '';
    updateCustomQList();
    renderCategoryGrid();
    sound.ding();
  });
}

function updateCustomQList() {
  const list = $('custom-q-list');
  if (customQuestions.length === 0) {
    list.innerHTML = '<p style="color:#94a3b8;font-size:0.86rem;text-align:center;">No custom questions yet.</p>';
    return;
  }
  list.innerHTML = customQuestions.map((q, idx) => `
    <div class="custom-q-item">
      <div>
        <strong>${escapeHtml(q.prompt)}</strong>
        <div style="color:#94a3b8;font-size:0.78rem;">${q.answers.length} answers · Top: ${escapeHtml(q.answers[0].text)} (${q.answers[0].points})</div>
      </div>
      <button type="button" class="pill-btn danger" data-del-cq="${idx}">Delete</button>
    </div>
  `).join('');

  list.querySelectorAll('[data-del-cq]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.delCq);
      customQuestions.splice(idx, 1);
      if (customQuestions.length === 0) selectedCategories.delete('custom');
      saveCustomQuestions();
      updateCustomQList();
      renderCategoryGrid();
    });
  });
}

function renderScoreAdjustModal() {
  const body = $('score-adjust-body');
  body.innerHTML = state.teams.map(team => `
    <div class="score-adjust-row">
      <div>
        <strong style="font-size:1.05rem;">${escapeHtml(team.name)}</strong>
        <div style="color:#fde047;font-family:var(--font-display);font-size:1.5rem;">${team.score} pts</div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="pill-btn" data-adj-team="${team.id}" data-delta="-50">-50</button>
        <button type="button" class="pill-btn" data-adj-team="${team.id}" data-delta="-10">-10</button>
        <button type="button" class="pill-btn" data-adj-team="${team.id}" data-delta="10">+10</button>
        <button type="button" class="pill-btn" data-adj-team="${team.id}" data-delta="50">+50</button>
      </div>
    </div>
  `).join('');

  body.querySelectorAll('[data-adj-team]').forEach(btn => {
    btn.addEventListener('click', () => {
      adjustTeamScore(state, Number(btn.dataset.adjTeam), Number(btn.dataset.delta));
      renderScoreAdjustModal();
      onStateUpdated();
    });
  });
}

// ==================== KEYBOARD SHORTCUTS ====================

function bindKeyboardShortcuts() {
  window.addEventListener('keydown', e => {
    const tag = (e.target?.tagName || '').toLowerCase();
    const isTyping = tag === 'input' || tag === 'textarea' || e.target?.isContentEditable;

    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.add('hidden'));
      return;
    }

    if (isTyping) return;

    const key = e.key.toLowerCase();
    if (key === 'f') {
      toggleFullscreen();
      return;
    }
    if (key === 'm') {
      sound.setMuted(!sound.muted);
      syncSoundButtons();
      return;
    }
    if (key === 't' && state.phase !== 'setup') {
      setTvMode(!tvMode);
      return;
    }

    // Face-Off / Sudden Death Buzzers
    if ((state.phase === 'faceoff' || state.phase === 'sudden_death') && state.faceoff.activeTeam === null) {
      if (key === 'a') {
        e.preventDefault();
        buzzIn(state, 0);
        onStateUpdated();
        return;
      }
      if (key === 'l') {
        e.preventDefault();
        buzzIn(state, 1);
        onStateUpdated();
        return;
      }
    }

    // Host mode quick reveal (1-8) and strike (X)
    if (state.mode === 'host' && ['faceoff', 'playing', 'steal', 'round_end', 'sudden_death'].includes(state.phase)) {
      if (key >= '1' && key <= '8') {
        const idx = Number(key) - 1;
        if (state.currentQuestion && idx < state.currentQuestion.answers.length) {
          if ((state.phase === 'faceoff' || state.phase === 'sudden_death') && state.faceoff.activeTeam === null) return;
          applyAnswerDecision(state, idx);
          onStateUpdated();
        }
        return;
      }
      if (key === 'x' && state.phase !== 'round_end') {
        if ((state.phase === 'faceoff' || state.phase === 'sudden_death') && state.faceoff.activeTeam === null) return;
        applyAnswerDecision(state, -1);
        onStateUpdated();
        return;
      }
    }

    // Spacebar to reveal next Fast Money row
    if (state.phase === 'fast_money_reveal' && e.code === 'Space') {
      e.preventDefault();
      revealNextFastMoneyCell(state);
      onStateUpdated();
    }
  });
}

// ==================== EVENT REACTIONS (SFX, OVERLAYS, CONFETTI) ====================

function processLastEvent() {
  const ev = state.lastEvent;
  if (!ev || ev.id === lastProcessedEventId) return;
  lastProcessedEventId = ev.id;

  switch (ev.type) {
    case 'buzz': {
      sound.buzz(ev.team);
      feedbackState = {
        text: `⚡ ${state.teams[ev.team].name} buzzed in first!`,
        tone: 'warn'
      };
      break;
    }
    case 'faceoff_top_win': {
      sound.ding();
      setTimeout(() => sound.roundWin(), 240);
      feedbackState = {
        text: `🎯 #1 ANSWER! ${state.teams[ev.team].name} wins Face-Off!`,
        tone: 'success'
      };
      break;
    }
    case 'faceoff_hit': {
      sound.ding();
      feedbackState = {
        text: `✅ #${ev.index + 1} on board! ${state.teams[ev.nextTeam].name} to beat it!`,
        tone: 'success'
      };
      break;
    }
    case 'faceoff_win': {
      sound.ding();
      setTimeout(() => sound.roundWin(), 220);
      feedbackState = {
        text: `🏆 ${state.teams[ev.team].name} wins Face-Off with #${ev.index + 1}!`,
        tone: 'success'
      };
      break;
    }
    case 'faceoff_lower_hit': {
      sound.ding();
      feedbackState = {
        text: `#${ev.index + 1} on board — ${state.teams[ev.winner].name} had higher rank!`,
        tone: 'warn'
      };
      break;
    }
    case 'faceoff_miss': {
      sound.strike();
      showStrikeOverlay(1);
      feedbackState = {
        text: `❌ Miss! ${state.teams[ev.nextTeam].name}'s turn to get on the board!`,
        tone: 'danger'
      };
      break;
    }
    case 'faceoff_miss_lost': {
      sound.strike();
      showStrikeOverlay(1);
      feedbackState = {
        text: `❌ Miss! ${state.teams[ev.winner].name} wins the Face-Off!`,
        tone: 'danger'
      };
      break;
    }
    case 'play_or_pass': {
      sound.softBlip();
      feedbackState = {
        text: ev.decision === 'pass'
          ? `${state.teams[ev.winner].name} PASSED to ${state.teams[ev.controllingTeam].name}!`
          : `${state.teams[ev.controllingTeam].name} chose to PLAY!`,
        tone: 'info'
      };
      break;
    }
    case 'correct_answer': {
      sound.ding();
      feedbackState = {
        text: `✅ ${state.currentQuestion.answers[ev.index].text} (+${ev.points})`,
        tone: 'success'
      };
      break;
    }
    case 'already_revealed': {
      sound.softBlip();
      feedbackState = {
        text: `Already on board ("${ev.text}") — no strike!`,
        tone: 'warn'
      };
      break;
    }
    case 'strike': {
      sound.strike();
      showStrikeOverlay(ev.strikeCount);
      feedbackState = {
        text: `❌ Strike ${ev.strikeCount}/3 for ${state.teams[ev.team].name}!`,
        tone: 'danger'
      };
      break;
    }
    case 'strike_three_steal': {
      sound.strike();
      showStrikeOverlay(3);
      setTimeout(() => sound.stealAlert(), 650);
      feedbackState = {
        text: `🚨 3 STRIKES! ${state.teams[ev.stealTeam].name} gets 1 shot to STEAL!`,
        tone: 'danger'
      };
      break;
    }
    case 'round_cleared': {
      sound.ding();
      setTimeout(() => {
        sound.roundWin();
        confetti.burst(110, false);
      }, 280);
      feedbackState = {
        text: `🎉 BOARD CLEARED! ${state.teams[ev.winner].name} +${ev.points} pts!`,
        tone: 'success'
      };
      break;
    }
    case 'round_stolen': {
      sound.ding();
      setTimeout(() => {
        sound.roundWin();
        confetti.burst(130, true);
      }, 280);
      feedbackState = {
        text: `🔥 STOLEN! ${state.teams[ev.winner].name} takes +${ev.points} pts!`,
        tone: 'success'
      };
      break;
    }
    case 'round_defended': {
      sound.strike();
      showStrikeOverlay(1);
      setTimeout(() => sound.roundWin(), 650);
      feedbackState = {
        text: `🛡️ Steal missed! ${state.teams[ev.winner].name} keeps +${ev.points} pts!`,
        tone: 'warn'
      };
      break;
    }
    case 'sudden_death_start': {
      sound.stealAlert();
      feedbackState = {
        text: '⚡ TIE GAME! SUDDEN DEATH — #1 Answer Only (3×)!',
        tone: 'warn'
      };
      break;
    }
    case 'sudden_death_win': {
      sound.victory();
      confetti.burst(180, true);
      feedbackState = {
        text: `🏆 SUDDEN DEATH WINNER: ${state.teams[ev.team].name} (+${ev.points} pts)!`,
        tone: 'success'
      };
      break;
    }
    case 'reveal_remaining': {
      sound.ding();
      break;
    }
    case 'fast_money_start': {
      sound.roundWin();
      startFastMoneyTimer();
      break;
    }
    case 'fast_money_duplicate': {
      sound.duplicate();
      feedbackState = {
        text: `🚫 UH-OH! "${ev.guess}" was already said by Player 1! Try another!`,
        tone: 'danger'
      };
      break;
    }
    case 'fast_money_answered': {
      sound.softBlip();
      feedbackState = null;
      break;
    }
    case 'fast_money_p1_done':
    case 'fast_money_p2_done':
    case 'fast_money_timeout': {
      stopFastMoneyTimer();
      sound.strike();
      feedbackState = null;
      break;
    }
    case 'fast_money_ding': {
      sound.ding();
      break;
    }
    case 'fast_money_zero': {
      sound.strike();
      break;
    }
    case 'fast_money_victory': {
      sound.victory();
      confetti.burst(220, true);
      break;
    }
    case 'game_over': {
      stopFastMoneyTimer();
      sound.victory();
      confetti.burst(200, true);
      break;
    }
    default:
      break;
  }
}

function showStrikeOverlay(count = 1) {
  const overlay = $('strike-overlay');
  const clamped = Math.max(1, Math.min(3, count));
  overlay.innerHTML = Array.from({ length: clamped }, () => '<div class="big-x-box">X</div>').join('');
  overlay.classList.add('show');
  document.body.classList.remove('screen-shake');
  void document.body.offsetWidth;
  document.body.classList.add('screen-shake');

  clearTimeout(strikeTimer);
  strikeTimer = setTimeout(() => {
    overlay.classList.remove('show');
    document.body.classList.remove('screen-shake');
  }, 1050);
}

function revealRemainingAnimated() {
  if (!state.currentQuestion) return;
  const total = state.isSuddenDeath ? 1 : state.currentQuestion.answers.length;
  const unrevealed = [];
  for (let i = 0; i < total; i++) {
    if (!state.revealedIndices.includes(i)) unrevealed.push(i);
  }
  if (unrevealed.length === 0) return;

  unrevealed.forEach((idx, step) => {
    setTimeout(() => {
      if (!state.revealedIndices.includes(idx)) {
        state.revealedIndices = [...state.revealedIndices, idx];
        sound.ding();
        renderBoardTiles();
        renderControlDeck();
        renderHostTray();
        broadcastState();
      }
    }, step * 320);
  });
}

// ==================== FAST MONEY TIMER ====================

function startFastMoneyTimer() {
  stopFastMoneyTimer();
  if (!state.fastMoney || !state.fastMoney.timed) return;
  fmSecondsLeft = state.phase === 'fast_money_p1' ? state.fastMoney.p1Duration : state.fastMoney.p2Duration;
  fmTimerPaused = false;
  fmTimerInterval = setInterval(() => {
    if (fmTimerPaused) return;
    fmSecondsLeft -= 1;
    const timerEl = $('fm-timer-readout');
    if (timerEl) {
      timerEl.textContent = String(Math.max(0, fmSecondsLeft));
      timerEl.classList.toggle('urgent', fmSecondsLeft <= 5);
    }
    if (fmSecondsLeft > 0 && fmSecondsLeft <= 10) {
      sound.tick(fmSecondsLeft <= 5);
    }
    if (fmSecondsLeft <= 0) {
      stopFastMoneyTimer();
      finishFastMoneyTurnOnTimeout(state);
      onStateUpdated();
    }
  }, 1000);
}

function stopFastMoneyTimer() {
  if (fmTimerInterval) {
    clearInterval(fmTimerInterval);
    fmTimerInterval = null;
  }
}

// ==================== MASTER RENDER ====================

function onStateUpdated() {
  processLastEvent();
  renderAll();
  broadcastState();
}

function renderAll() {
  const inMainStage = ['faceoff', 'play_or_pass', 'playing', 'steal', 'round_end', 'sudden_death'].includes(state.phase);
  const inFastMoney = state.phase.startsWith('fast_money_');
  const inGameOver = state.phase === 'game_over';

  document.body.classList.toggle('stage-active', inMainStage);
  if (!inMainStage && tvMode) {
    setTvMode(false);
  }

  $('view-setup').classList.toggle('hidden', state.phase !== 'setup');
  $('view-stage').classList.toggle('hidden', !inMainStage);
  $('view-fast-money').classList.toggle('hidden', !inFastMoney);
  $('view-game-over').classList.toggle('hidden', !inGameOver);

  // Topbar context buttons
  const playingAny = state.phase !== 'setup';
  $('btn-new-game').classList.toggle('hidden', !playingAny);
  $('btn-tv-mode').classList.toggle('hidden', !inMainStage);
  $('btn-toggle-mode').classList.toggle('hidden', !inMainStage);
  $('btn-host-remote').classList.toggle('hidden', !inMainStage);
  $('btn-score-modal').classList.toggle('hidden', !playingAny);

  const canSwap = inMainStage && (state.phase === 'faceoff' || state.phase === 'sudden_death') && state.revealedIndices.length === 0;
  $('btn-swap-q').classList.toggle('hidden', !canSwap);

  if (inMainStage) {
    $('btn-toggle-mode').textContent = state.mode === 'host' ? '🎤 Host' : '🤖 Auto';
    $('btn-toggle-mode').classList.toggle('active', state.mode === 'host');
    $('topbar-round-info').textContent = state.isSuddenDeath
      ? '⚡ Sudden Death · 3×'
      : `Round ${state.roundIndex + 1}/${state.multipliers.length} · ${state.multiplier}×`;
    renderStage();
  } else if (inFastMoney) {
    $('topbar-round-info').textContent = '⚡ Fast Money Bonus';
    renderFastMoney();
  } else if (inGameOver) {
    $('topbar-round-info').textContent = '🏆 Final Results';
    renderGameOver();
  } else {
    $('topbar-round-info').textContent = 'Game Night Edition';
  }
}

function renderStage() {
  const activeTeam = getActiveTeamId();
  const isSteal = state.phase === 'steal';

  state.teams.forEach((team, i) => {
    $(`name-${i}`).textContent = team.name;
    $(`score-${i}`).textContent = String(team.score);

    const podium = $(`podium-${i}`);
    podium.classList.toggle('active-turn', activeTeam === i && !isSteal);
    podium.classList.toggle('steal-turn', activeTeam === i && isSteal);

    const pill = $(`turn-pill-${i}`);
    if (activeTeam === i) {
      pill.classList.remove('hidden');
      if (isSteal) pill.textContent = 'Chance to Steal!';
      else if (state.phase === 'faceoff' || state.phase === 'sudden_death') pill.textContent = 'Face-Off';
      else if (state.phase === 'play_or_pass') pill.textContent = 'Play or Pass';
      else pill.textContent = 'Playing Board';
    } else {
      pill.classList.add('hidden');
    }

    const strikesRow = $(`strikes-${i}`);
    const showStrikes = (state.phase === 'playing' || state.phase === 'steal') && state.controllingTeam === i;
    const count = showStrikes ? state.strikes : 0;
    strikesRow.querySelectorAll('.strike-pip').forEach((pip, idx) => {
      pip.classList.toggle('lit', idx < count);
    });
  });

  // Round Bank
  const effectiveBank = state.roundBank * state.multiplier;
  $('round-bank').textContent = String(effectiveBank);
  const multPill = $('multiplier-pill');
  multPill.className = `multiplier-pill ${state.multiplier === 2 ? 'mult-2' : state.multiplier >= 3 ? 'mult-3' : ''}`;
  multPill.textContent = state.isSuddenDeath
    ? 'Sudden Death · 3×'
    : `R${state.roundIndex + 1} · ${state.multiplier === 1 ? 'Single' : state.multiplier === 2 ? 'Double 2×' : 'Triple 3×'}`;

  // Question Banner
  const catObj = CATEGORIES.find(c => c.id === state.currentQuestion?.category);
  $('question-category-label').textContent = catObj ? `${catObj.icon} ${catObj.name}` : '✨ Custom Survey';

  const badge = $('phase-badge');
  badge.className = 'phase-badge';
  if (state.phase === 'faceoff') badge.textContent = 'FACE-OFF';
  else if (state.phase === 'play_or_pass') badge.textContent = 'PLAY OR PASS';
  else if (state.phase === 'playing') badge.textContent = `${state.teams[state.controllingTeam].name} IN CONTROL`;
  else if (state.phase === 'steal') {
    badge.textContent = '🚨 CHANCE TO STEAL!';
    badge.classList.add('steal');
  } else if (state.phase === 'sudden_death') {
    badge.textContent = '⚡ SUDDEN DEATH (#1 ONLY)';
    badge.classList.add('sudden');
  } else if (state.phase === 'round_end') {
    badge.textContent = 'ROUND COMPLETE';
  }

  $('question-text').textContent = state.currentQuestion?.prompt || '';

  renderBoardTiles();
  renderControlDeck();
  renderHostTray();
}

function getActiveTeamId() {
  if (state.phase === 'faceoff' || state.phase === 'sudden_death') return state.faceoff.activeTeam;
  if (state.phase === 'play_or_pass') return state.faceoff.winner;
  if (state.phase === 'playing') return state.controllingTeam;
  if (state.phase === 'steal') return state.stealTeam;
  if (state.phase === 'round_end') return state.roundWinner;
  return null;
}

function renderBoardTiles() {
  const grid = $('answers-grid');
  const q = state.currentQuestion;
  if (!q) return;

  const boardKey = `${q.id}-${state.isSuddenDeath ? 'sd' : 'reg'}`;
  const slotCount = state.isSuddenDeath ? 1 : 8;
  const answerCount = state.isSuddenDeath ? 1 : q.answers.length;

  if (lastRenderedBoardKey !== boardKey) {
    lastRenderedBoardKey = boardKey;
    grid.className = `answers-grid ${state.isSuddenDeath ? 'sudden-death-grid' : ''}`;
    let html = '';
    for (let i = 0; i < slotCount; i++) {
      if (i < answerCount) {
        const ans = q.answers[i];
        html += `
          <div class="tile-slot">
            <div class="tile-card" data-tile-index="${i}">
              <div class="tile-face tile-front">
                <div class="tile-num-oval">${i + 1}</div>
              </div>
              <div class="tile-face tile-back">
                <div class="tile-answer-text">${escapeHtml(ans.text)}</div>
                <div class="tile-answer-pts">${ans.points}</div>
              </div>
            </div>
          </div>
        `;
      } else {
        html += '<div class="tile-blank" aria-hidden="true"></div>';
      }
    }
    grid.innerHTML = html;

    grid.querySelectorAll('.tile-card').forEach(card => {
      card.addEventListener('click', () => {
        const idx = Number(card.dataset.tileIndex);
        const canDirectClick =
          state.phase === 'round_end' ||
          (state.mode === 'host' &&
            ['faceoff', 'playing', 'steal', 'sudden_death'].includes(state.phase) &&
            !(state.phase === 'faceoff' && state.faceoff.activeTeam === null) &&
            !(state.phase === 'sudden_death' && state.faceoff.activeTeam === null));

        if (!canDirectClick || state.revealedIndices.includes(idx)) return;
        applyAnswerDecision(state, idx);
        onStateUpdated();
      });
    });
  }

  const clickableNow =
    state.phase === 'round_end' ||
    (state.mode === 'host' &&
      ['faceoff', 'playing', 'steal', 'sudden_death'].includes(state.phase) &&
      !((state.phase === 'faceoff' || state.phase === 'sudden_death') && state.faceoff.activeTeam === null));

  grid.querySelectorAll('.tile-card').forEach(card => {
    const idx = Number(card.dataset.tileIndex);
    const shouldReveal = state.revealedIndices.includes(idx);
    const wasRevealed = card.classList.contains('revealed');

    card.classList.toggle('clickable', clickableNow && !shouldReveal);
    if (shouldReveal && !wasRevealed) {
      card.classList.add('revealed', 'just-revealed');
      setTimeout(() => card.classList.remove('just-revealed'), 850);
    } else if (!shouldReveal && wasRevealed) {
      card.classList.remove('revealed');
    }
  });
}

function renderControlDeck() {
  const statusEl = $('deck-status-msg');
  const bodyEl = $('deck-body');
  const fbEl = $('feedback-banner');

  if (feedbackState) {
    fbEl.className = `feedback-banner ${feedbackState.tone || ''}`;
    fbEl.textContent = feedbackState.text;
    fbEl.classList.remove('hidden');
  } else {
    fbEl.classList.add('hidden');
  }

  // 1. Face-Off or Sudden Death waiting for Buzzer
  if ((state.phase === 'faceoff' || state.phase === 'sudden_death') && state.faceoff.activeTeam === null) {
    statusEl.innerHTML = state.isSuddenDeath
      ? '⚡ <strong>SUDDEN DEATH!</strong> Buzz in and name the #1 answer to win!'
      : '🔔 <strong>FACE-OFF!</strong> Hit your buzzer (<kbd>A</kbd> / <kbd>L</kbd>) to answer first!';

    bodyEl.innerHTML = `
      <div class="buzzer-grid">
        <button type="button" class="buzzer-btn team-0" id="btn-buzz-0">
          <span>🔔 ${escapeHtml(state.teams[0].name)}</span>
          <span class="kbd-hint">Key: A</span>
        </button>
        <button type="button" class="buzzer-btn team-1" id="btn-buzz-1">
          <span>🔔 ${escapeHtml(state.teams[1].name)}</span>
          <span class="kbd-hint">Key: L</span>
        </button>
      </div>
    `;
    $('btn-buzz-0').addEventListener('click', () => { buzzIn(state, 0); onStateUpdated(); });
    $('btn-buzz-1').addEventListener('click', () => { buzzIn(state, 1); onStateUpdated(); });
    return;
  }

  // 2. Play or Pass Decision
  if (state.phase === 'play_or_pass') {
    const winner = state.teams[state.faceoff.winner];
    const other = state.teams[1 - state.faceoff.winner];
    statusEl.innerHTML = `🏆 <strong>${escapeHtml(winner.name)}</strong> won Face-Off! <strong>PLAY</strong> or <strong>PASS</strong>?`;
    bodyEl.innerHTML = `
      <div class="action-center-row">
        <button type="button" class="btn btn-gold btn-lg" id="btn-choose-play">▶ Play the Board</button>
        <button type="button" class="btn btn-blue btn-lg" id="btn-choose-pass">↪ Pass to ${escapeHtml(other.name)}</button>
      </div>
    `;
    $('btn-choose-play').addEventListener('click', () => { choosePlayOrPass(state, 'play'); onStateUpdated(); });
    $('btn-choose-pass').addEventListener('click', () => { choosePlayOrPass(state, 'pass'); onStateUpdated(); });
    return;
  }

  // 3. Round End
  if (state.phase === 'round_end') {
    const winner = state.teams[state.roundWinner];
    const totalSlots = state.isSuddenDeath ? 1 : state.currentQuestion.answers.length;
    const hasUnrevealed = state.revealedIndices.length < totalSlots;
    const isFinal = state.isSuddenDeath || (state.roundIndex + 1 >= state.multipliers.length);

    let nextLabel = 'Next Round →';
    if (state.isSuddenDeath) nextLabel = '🏆 Final Podium →';
    else if (isFinal && state.teams[0].score === state.teams[1].score) nextLabel = '⚡ Sudden Death →';
    else if (isFinal) nextLabel = '⚡ Fast Money / Podium →';

    statusEl.innerHTML = `🎉 <strong>${escapeHtml(winner.name)}</strong> banks <strong>+${state.roundPointsAwarded} pts</strong>!`;
    bodyEl.innerHTML = `
      <div class="action-center-row">
        ${hasUnrevealed ? '<button type="button" class="btn btn-blue" id="btn-reveal-missed">👀 Reveal Missed</button>' : ''}
        <button type="button" class="btn btn-gold btn-lg" id="btn-next-round">${nextLabel}</button>
      </div>
    `;
    $('btn-reveal-missed')?.addEventListener('click', revealRemainingAnimated);
    $('btn-next-round').addEventListener('click', () => {
      feedbackState = null;
      advanceAfterRound(state);
      onStateUpdated();
    });
    return;
  }

  // 4. Active Guessing
  const team = state.teams[getActiveTeamId()];
  if (state.phase === 'faceoff') {
    if (state.faceoff.firstResult) {
      statusEl.innerHTML = `<strong>${escapeHtml(team.name)}</strong>: Beat rank <strong>#${state.faceoff.firstResult.answerIndex + 1}</strong>!`;
    } else if (state.faceoff.firstShotTaken) {
      statusEl.innerHTML = `<strong>${escapeHtml(team.name)}</strong>: Hit <strong>ANY answer</strong> to win Face-Off!`;
    } else {
      statusEl.innerHTML = `<strong>${escapeHtml(team.name)}</strong> buzzed in! Answer:`;
    }
  } else if (state.phase === 'steal') {
    statusEl.innerHTML = `🚨 <strong>STEAL!</strong> <strong>${escapeHtml(team.name)}</strong> — 1 answer to steal <strong>${state.roundBank * state.multiplier} pts</strong>!`;
  } else if (state.phase === 'sudden_death') {
    statusEl.innerHTML = `⚡ <strong>${escapeHtml(team.name)}</strong> — Name the <strong>#1 answer</strong>!`;
  } else {
    const remaining = state.currentQuestion.answers.length - state.revealedIndices.length;
    statusEl.innerHTML = `<strong>${escapeHtml(team.name)}</strong> playing · <strong>${remaining}</strong> left · <strong>${state.strikes}/3</strong> strikes`;
  }

  if (state.mode === 'auto') {
    bodyEl.innerHTML = `
      <form class="guess-form" id="guess-form">
        <input
          id="guess-input"
          class="guess-input"
          type="text"
          autocomplete="off"
          placeholder="Type ${escapeHtml(team.name)}'s guess..."
        />
        <button type="submit" class="btn btn-gold">Survey Says!</button>
        <button type="button" class="btn btn-red" id="btn-manual-strike" title="Skip / Strike">✕ Strike</button>
      </form>
    `;

    const form = $('guess-form');
    const input = $('guess-input');
    form.addEventListener('submit', e => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      submitTextGuess(state, val);
      onStateUpdated();
    });
    $('btn-manual-strike').addEventListener('click', () => {
      applyAnswerDecision(state, -1, 'Pass / Strike');
      onStateUpdated();
    });
    setTimeout(() => input?.focus(), 20);
  } else {
    bodyEl.innerHTML = `
      <div class="action-center-row">
        <button type="button" class="btn btn-red" id="btn-host-strike">✕ Wrong Answer (Strike) [X]</button>
        ${(state.phase === 'faceoff' || state.phase === 'sudden_death') && !state.faceoff.firstShotTaken
          ? '<button type="button" class="btn btn-ghost" id="btn-reset-buzz">↺ Re-open Buzzers</button>'
          : ''}
      </div>
    `;
    $('btn-host-strike').addEventListener('click', () => {
      applyAnswerDecision(state, -1);
      onStateUpdated();
    });
    $('btn-reset-buzz')?.addEventListener('click', () => {
      resetBuzz(state);
      onStateUpdated();
    });
  }
}

function renderHostTray() {
  const tray = $('host-tray');
  const showTray = state.mode === 'host' && !tvMode && state.currentQuestion && state.phase !== 'play_or_pass';
  if (!showTray) {
    tray.classList.add('hidden');
    return;
  }

  tray.classList.remove('hidden');
  const canReveal = !(
    (state.phase === 'faceoff' || state.phase === 'sudden_death') &&
    state.faceoff.activeTeam === null
  );
  const answers = state.isSuddenDeath
    ? [state.currentQuestion.answers[0]]
    : state.currentQuestion.answers;

  tray.innerHTML = `
    <div class="host-tray-header">
      <span>🎤 Host Key ${hideTvSpoilers ? '(Hidden for TV)' : '(Click or press 1–8)'}</span>
      <button type="button" class="pill-btn" id="btn-toggle-spoilers">
        ${hideTvSpoilers ? '👁️ Show Key' : '🙈 Hide Key'}
      </button>
    </div>
    ${hideTvSpoilers ? '' : `
      <div class="host-answers-grid">
        ${answers.map((ans, idx) => {
          const rev = state.revealedIndices.includes(idx);
          return `
            <button type="button" class="host-ans-btn" data-host-idx="${idx}" ${rev || !canReveal ? 'disabled' : ''}>
              <span><strong>#${idx + 1}</strong> ${escapeHtml(ans.text)}</span>
              <span class="host-ans-pts">${ans.points}</span>
            </button>
          `;
        }).join('')}
      </div>
    `}
  `;

  $('btn-toggle-spoilers').addEventListener('click', () => {
    hideTvSpoilers = !hideTvSpoilers;
    renderHostTray();
  });

  tray.querySelectorAll('[data-host-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      applyAnswerDecision(state, Number(btn.dataset.hostIdx));
      onStateUpdated();
    });
  });
}

// ==================== FAST MONEY RENDERING ====================

function renderFastMoney() {
  const container = $('fm-container');

  if (state.phase === 'fast_money_intro') {
    const winner = state.teams[state.winnerTeam ?? 0];
    container.innerHTML = `
      <div style="text-align:center;">
        <div class="trophy-emoji">⚡</div>
        <h2 class="winner-title" style="margin-bottom:6px;">${escapeHtml(winner.name)} Wins the Main Game!</h2>
        <p style="color:#cbd5e1;font-size:1.02rem;margin-top:0;">
          Score: <strong>${escapeHtml(state.teams[0].name)} ${state.teams[0].score}</strong> — <strong>${escapeHtml(state.teams[1].name)} ${state.teams[1].score}</strong>
        </p>
        <div style="margin:16px auto;padding:16px;border-radius:16px;background:rgba(4,10,30,0.8);border:1.5px solid rgba(251,191,36,0.4);max-width:640px;">
          <h3 style="margin:0 0 6px;font-family:var(--font-display);font-size:1.45rem;color:#fde047;text-transform:uppercase;">Bonus Round: Fast Money!</h3>
          <p style="color:#cbd5e1;font-size:0.9rem;line-height:1.45;margin:0 0 14px;">
            Pick 2 players from <strong>${escapeHtml(winner.name)}</strong>! Each answers 5 rapid-fire questions (no duplicates!). Hit <strong>200+ points</strong> to win!
          </p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
            <select id="fm-set-select" class="text-input" style="max-width:260px;font-size:0.9rem;">
              ${FAST_MONEY_SETS.map((s, idx) => `<option value="${idx}" ${idx === fmSelectedSet ? 'selected' : ''}>Set ${idx + 1}: ${escapeHtml(s.name)}</option>`).join('')}
            </select>
            <button type="button" class="pill-btn ${fmTimed ? 'active' : ''}" id="btn-fm-timed">
              ${fmTimed ? '⏱️ Timer: 25s / 30s' : '♾️ Untimed Mode'}
            </button>
          </div>
          <div class="action-center-row">
            <button type="button" class="btn btn-gold btn-lg" id="btn-fm-go">⚡ Start Fast Money (Player 1)</button>
            <button type="button" class="btn btn-ghost" id="btn-fm-skip">Skip to Podium</button>
          </div>
        </div>
      </div>
    `;
    $('fm-set-select').addEventListener('change', e => {
      fmSelectedSet = Number(e.target.value);
    });
    $('btn-fm-timed').addEventListener('click', () => {
      fmTimed = !fmTimed;
      renderFastMoney();
    });
    $('btn-fm-go').addEventListener('click', () => {
      startFastMoney(state, { setIndex: fmSelectedSet, timed: fmTimed, teamId: state.winnerTeam ?? 0 });
      onStateUpdated();
    });
    $('btn-fm-skip').addEventListener('click', () => {
      skipToGameOver(state);
      onStateUpdated();
    });
    return;
  }

  const fm = state.fastMoney;
  if (!fm) return;

  if (state.phase === 'fast_money_p1' || state.phase === 'fast_money_p2') {
    const isP1 = state.phase === 'fast_money_p1';
    const slotArr = isP1 ? fm.p1Answers : fm.p2Answers;
    const q = fm.questions[fm.currentQ];

    container.innerHTML = `
      <div class="fm-header">
        <div>
          <span class="phase-badge">${escapeHtml(state.teams[fm.teamId].name)} · Player ${isP1 ? '1' : '2'} of 2</span>
          <h2 class="fm-title">Fast Money — Q${fm.currentQ + 1} of 5</h2>
        </div>
        ${fm.timed ? `<div id="fm-timer-readout" class="fm-timer ${fmSecondsLeft <= 5 ? 'urgent' : ''}">${fmSecondsLeft}</div>` : '<span class="phase-badge">♾️ UNTIMED</span>'}
      </div>

      <div class="fm-progress-dots">
        ${slotArr.map((ans, idx) => `<div class="fm-dot ${ans ? 'done' : idx === fm.currentQ ? 'active' : ''}"></div>`).join('')}
      </div>

      <div class="question-banner" style="margin-bottom:14px;">
        <h3 class="question-text">${escapeHtml(q.prompt)}</h3>
      </div>

      <form id="fm-form" class="guess-form">
        <input id="fm-input" class="guess-input" type="text" autocomplete="off" placeholder="Type Player ${isP1 ? '1' : '2'}'s answer..." />
        <button type="submit" class="btn btn-gold">Lock In →</button>
        <button type="button" class="btn btn-ghost" id="btn-fm-pass">Pass</button>
      </form>

      ${feedbackState ? `<div class="feedback-banner ${feedbackState.tone}" style="margin-top:10px;display:inline-block;">${escapeHtml(feedbackState.text)}</div>` : ''}

      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;flex-wrap:wrap;gap:10px;">
        <span style="color:#94a3b8;font-size:0.84rem;">
          ${isP1 ? 'Player 2: look away from the screen!' : 'Duplicate answers trigger the UH-OH double buzzer!'}
        </span>
        ${fm.timed ? `<button type="button" class="pill-btn" id="btn-fm-pause">${fmTimerPaused ? '▶ Resume Clock' : '⏸ Pause Clock'}</button>` : ''}
      </div>
    `;

    const input = $('fm-input');
    $('fm-form').addEventListener('submit', e => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      submitFastMoneyGuess(state, val);
      onStateUpdated();
    });
    $('btn-fm-pass').addEventListener('click', () => {
      passFastMoneyQuestion(state);
      onStateUpdated();
    });
    $('btn-fm-pause')?.addEventListener('click', () => {
      fmTimerPaused = !fmTimerPaused;
      renderFastMoney();
    });
    setTimeout(() => input?.focus(), 20);
    return;
  }

  if (state.phase === 'fast_money_handoff') {
    container.innerHTML = `
      <div style="text-align:center;padding:18px 12px;">
        <div class="trophy-emoji">🙈</div>
        <h2 class="winner-title">Player 1 Locked In!</h2>
        <p style="color:#cbd5e1;font-size:1.02rem;max-width:540px;margin:8px auto 20px;">
          Player 1's answers are hidden. Bring <strong>Player 2</strong> in!
          Any duplicate answer will trigger the <strong>UH-OH!</strong> double buzzer.
        </p>
        <button type="button" class="btn btn-gold btn-lg" id="btn-fm-p2-start">
          ▶ Start Player 2 (${fm.timed ? `${fm.p2Duration}s Clock` : 'Untimed'})
        </button>
      </div>
    `;
    $('btn-fm-p2-start').addEventListener('click', () => {
      startFastMoneyPlayer2(state);
      onStateUpdated();
    });
    return;
  }

  if (state.phase === 'fast_money_reveal') {
    const total = getFastMoneyRevealedTotal(fm);
    const allRevealed = fm.revealedRows >= 10;
    const wonGrand = allRevealed && total >= fm.targetScore;

    container.innerHTML = `
      <div class="fm-header">
        <div>
          <span class="phase-badge">${escapeHtml(state.teams[fm.teamId].name)} · Target: ${fm.targetScore} Pts</span>
          <h2 class="fm-title">Fast Money Survey Results</h2>
        </div>
        ${allRevealed
          ? `<span class="phase-badge ${wonGrand ? '' : 'steal'}" style="font-size:0.95rem;padding:5px 14px;">${wonGrand ? '🏆 200+ GRAND WIN!' : `Finished at ${total} Pts`}</span>`
          : ''}
      </div>

      <table class="fm-board-table">
        <thead>
          <tr>
            <th>Question</th>
            <th>Player 1</th>
            <th style="text-align:center;">Pts</th>
            <th>Player 2</th>
            <th style="text-align:center;">Pts</th>
          </tr>
        </thead>
        <tbody>
          ${fm.questions.map((q, idx) => {
            const p1Show = fm.revealedRows > idx;
            const p2Show = fm.revealedRows > idx + 5;
            const a1 = fm.p1Answers[idx];
            const a2 = fm.p2Answers[idx];
            return `
              <tr class="fm-row">
                <td>${idx + 1}. ${escapeHtml(q.prompt)}</td>
                <td>${p1Show ? escapeHtml(a1?.text || '—') : '<span style="color:#475569;">••••••</span>'}</td>
                <td class="fm-pts-cell">${p1Show ? (a1?.points ?? 0) : '—'}</td>
                <td>${p2Show ? escapeHtml(a2?.text || '—') : '<span style="color:#475569;">••••••</span>'}</td>
                <td class="fm-pts-cell">${p2Show ? (a2?.points ?? 0) : '—'}</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>

      <div class="fm-total-bar">
        <div>
          <div style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.1em;color:#94a3b8;font-weight:700;">Fast Money Total</div>
          <div style="font-size:0.86rem;color:#cbd5e1;">Need ${Math.max(0, fm.targetScore - total)} more to hit ${fm.targetScore}</div>
        </div>
        <div class="fm-total-score">${total} / ${fm.targetScore}</div>
      </div>

      <div class="action-center-row" style="margin-top:16px;">
        ${!allRevealed ? `
          <button type="button" class="btn btn-gold btn-lg" id="btn-fm-reveal-one">🔔 Reveal Next (Space)</button>
          <button type="button" class="btn btn-blue" id="btn-fm-reveal-all">Reveal All</button>
        ` : `
          <button type="button" class="btn btn-gold btn-lg" id="btn-fm-finish">🏆 Victory Podium</button>
        `}
      </div>
    `;

    $('btn-fm-reveal-one')?.addEventListener('click', () => {
      revealNextFastMoneyCell(state);
      onStateUpdated();
    });
    $('btn-fm-reveal-all')?.addEventListener('click', () => {
      const step = () => {
        if (state.phase === 'fast_money_reveal' && state.fastMoney && state.fastMoney.revealedRows < 10) {
          revealNextFastMoneyCell(state);
          onStateUpdated();
          if (state.phase === 'fast_money_reveal' && state.fastMoney.revealedRows < 10) {
            setTimeout(step, 340);
          }
        }
      };
      step();
    });
    $('btn-fm-finish')?.addEventListener('click', () => {
      skipToGameOver(state);
      onStateUpdated();
    });
  }
}

// ==================== GAME OVER PODIUM ====================

function renderGameOver() {
  const container = $('podium-container');
  const winIdx = state.winnerTeam ?? (state.teams[0].score >= state.teams[1].score ? 0 : 1);
  const winner = state.teams[winIdx];
  const fmTotal = state.fastMoney ? getFastMoneyRevealedTotal(state.fastMoney) : null;

  container.innerHTML = `
    <div class="trophy-emoji">🏆</div>
    <h2 class="winner-title">${escapeHtml(winner.name)} Wins!</h2>
    <p style="color:#cbd5e1;font-size:1.02rem;margin-top:0;">
      ${fmTotal !== null
        ? (fmTotal >= 200
            ? `Grand Champions! Scored ${fmTotal} points in Fast Money!`
            : `What a battle! Finished Fast Money with ${fmTotal} points!`)
        : 'Survey says... undisputed Family Feud champions!'}
    </p>

    <div class="final-scores-row">
      ${state.teams.map((t, i) => `
        <div class="final-score-tile ${i === winIdx ? 'winner' : ''}">
          <div style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.1em;color:${i === winIdx ? '#fde047' : '#94a3b8'};font-weight:700;">
            ${i === winIdx ? '👑 Champions' : 'Runner-Up'}
          </div>
          <div style="font-family:var(--font-display);font-size:1.45rem;text-transform:uppercase;margin:4px 0;">${escapeHtml(t.name)}</div>
          <div class="final-score-num">${t.score}</div>
        </div>
      `).join('')}
    </div>

    <div class="action-center-row">
      <button type="button" class="btn btn-gold btn-lg" id="btn-rematch">🔄 Instant Rematch</button>
      <button type="button" class="btn btn-blue" id="btn-back-lobby">⚙️ Setup Lobby</button>
    </div>
  `;

  $('btn-rematch').addEventListener('click', () => {
    const usedSoFar = [...state.usedQuestionIds];
    const t1 = state.teams[0].name;
    const t2 = state.teams[1].name;
    const mode = state.mode;
    const preset = state.preset;
    const cats = [...state.selectedCategories];
    lastRenderedBoardKey = null;
    feedbackState = null;

    state = startGame({ mode, preset, selectedCategories: cats, team1Name: t1, team2Name: t2 }, customQuestions);
    const freshPool = state.questionPool.filter(q => !usedSoFar.includes(q.id));
    if (freshPool.length >= state.multipliers.length + 1) {
      state.usedQuestionIds = usedSoFar;
      swapCurrentQuestion(state);
    }
    acquireWakeLock();
    sound.roundWin();
    onStateUpdated();
  });

  $('btn-back-lobby').addEventListener('click', returnToLobby);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

init();
