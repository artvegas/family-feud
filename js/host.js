const CHANNEL_NAME = 'family-feud-sync-v1';
const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(CHANNEL_NAME) : null;

let remoteState = null;

function sendAction(action, payload = {}) {
  if (!channel) return;
  channel.postMessage({ type: 'HOST_ACTION', action, payload });
}

function requestSync() {
  if (!channel) return;
  channel.postMessage({ type: 'REQUEST_STATE' });
}

if (channel) {
  channel.onmessage = evt => {
    const msg = evt.data;
    if (msg?.type === 'STATE_SYNC' && msg.state) {
      remoteState = msg.state;
      document.getElementById('sync-status').textContent = 'Live synced with TV Stage';
      renderRemote();
    }
  };
  requestSync();
} else {
  document.getElementById('sync-status').textContent = 'BroadcastChannel unavailable in this browser';
}

document.getElementById('btn-sync-now').addEventListener('click', requestSync);

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderRemote() {
  const root = document.getElementById('remote-body');
  if (!remoteState || remoteState.phase === 'setup') {
    root.innerHTML = `
      <div class="remote-card" style="text-align:center;">
        <h3 style="margin-top:0;color:#fde047;font-family:var(--font-display);text-transform:uppercase;">Waiting for Game to Start</h3>
        <p style="color:#cbd5e1;font-size:0.9rem;">Start a game on the main Family Feud screen and all survey answers &amp; host controls will appear right here — completely hidden from the TV screen!</p>
      </div>
    `;
    return;
  }

  const s = remoteState;
  const q = s.currentQuestion;
  const answers = q ? (s.isSuddenDeath ? [q.answers[0]] : q.answers) : [];
  const waitingBuzz = (s.phase === 'faceoff' || s.phase === 'sudden_death') && s.faceoff.activeTeam === null;

  let phaseControls = '';
  if (waitingBuzz) {
    phaseControls = `
      <div class="remote-btn-row">
        <button type="button" class="btn btn-gold" data-act="buzz" data-team="0">🔔 Buzz ${escapeHtml(s.teams[0].name)}</button>
        <button type="button" class="btn btn-blue" data-act="buzz" data-team="1">🔔 Buzz ${escapeHtml(s.teams[1].name)}</button>
      </div>
    `;
  } else if (s.phase === 'play_or_pass') {
    const w = s.teams[s.faceoff.winner];
    phaseControls = `
      <div style="margin-bottom:8px;font-weight:700;color:#fde047;">${escapeHtml(w.name)} won Face-Off:</div>
      <div class="remote-btn-row">
        <button type="button" class="btn btn-gold" data-act="play_or_pass" data-dec="play">▶ Play Board</button>
        <button type="button" class="btn btn-blue" data-act="play_or_pass" data-dec="pass">↪ Pass Board</button>
      </div>
    `;
  } else if (s.phase === 'round_end') {
    phaseControls = `
      <div class="remote-btn-row">
        <button type="button" class="btn btn-blue" data-act="reveal_all">👀 Reveal Remaining</button>
        <button type="button" class="btn btn-gold" data-act="next_round">Next Round →</button>
      </div>
    `;
  } else if (s.phase === 'fast_money_reveal') {
    phaseControls = `
      <div class="remote-btn-row">
        <button type="button" class="btn btn-gold" data-act="fm_reveal_next">🔔 Reveal Next Fast Money Row</button>
        <button type="button" class="btn btn-blue" data-act="skip_game_over">🏆 Finish to Podium</button>
      </div>
    `;
  } else if (['faceoff', 'playing', 'steal', 'sudden_death'].includes(s.phase)) {
    phaseControls = `
      <div class="remote-btn-row">
        <button type="button" class="btn btn-red" data-act="strike">✕ Wrong Answer (Strike)</button>
        ${(s.phase === 'faceoff' || s.phase === 'sudden_death') && !s.faceoff.firstShotTaken
          ? '<button type="button" class="btn btn-ghost" data-act="reset_buzz">↺ Reset Buzz</button>'
          : ''}
      </div>
    `;
  }

  root.innerHTML = `
    <div class="remote-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <span class="phase-badge">${escapeHtml(s.phase.replace(/_/g, ' ').toUpperCase())}</span>
        <span style="color:#fde047;font-family:var(--font-display);font-size:1.2rem;">BANK: ${s.roundBank * s.multiplier} (${s.multiplier}×)</span>
      </div>
      <div class="remote-scores">
        ${s.teams.map(t => `
          <div class="remote-score-box">
            <div style="font-weight:700;font-size:0.85rem;color:#cbd5e1;">${escapeHtml(t.name)}</div>
            <div style="font-family:var(--font-display);font-size:1.8rem;color:#fde047;">${t.score}</div>
            <div style="display:flex;gap:4px;margin-top:6px;">
              <button type="button" class="pill-btn" data-score-team="${t.id}" data-delta="-10">-10</button>
              <button type="button" class="pill-btn" data-score-team="${t.id}" data-delta="10">+10</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    ${q && !s.phase.startsWith('fast_money_') && s.phase !== 'game_over' ? `
      <div class="remote-card">
        <div style="font-size:0.78rem;color:#94a3b8;text-transform:uppercase;letter-spacing:0.08em;font-weight:700;">Current Survey Prompt</div>
        <div style="font-size:1.05rem;font-weight:700;margin:6px 0 12px;">${escapeHtml(q.prompt)}</div>

        ${phaseControls}

        <div class="remote-answers" style="margin-top:14px;">
          ${answers.map((ans, idx) => {
            const revealed = s.revealedIndices.includes(idx);
            const disabled = revealed || waitingBuzz || s.phase === 'play_or_pass';
            return `
              <button type="button" class="remote-ans-btn" data-reveal-idx="${idx}" ${disabled ? 'disabled' : ''}>
                <span>#${idx + 1} · ${escapeHtml(ans.text)}</span>
                <span class="host-ans-pts">${ans.points}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    ` : `<div class="remote-card">${phaseControls || '<p style="margin:0;color:#cbd5e1;">Follow along on the main screen.</p>'}</div>`}

    <div class="remote-card">
      <div style="font-size:0.78rem;color:#94a3b8;text-transform:uppercase;letter-spacing:0.08em;font-weight:700;margin-bottom:8px;">Host Soundboard &amp; Tools</div>
      <div class="remote-btn-row">
        <button type="button" class="pill-btn" data-sfx="ding">🔔 Ding</button>
        <button type="button" class="pill-btn" data-sfx="strike">❌ Buzzer X</button>
        <button type="button" class="pill-btn" data-sfx="fanfare">🎉 Fanfare</button>
        ${s.revealedIndices.length === 0 && (s.phase === 'faceoff' || s.phase === 'sudden_death')
          ? '<button type="button" class="pill-btn" data-act="swap_question">🔀 Swap Q</button>'
          : ''}
      </div>
    </div>
  `;

  root.querySelectorAll('[data-reveal-idx]').forEach(btn => {
    btn.addEventListener('click', () => sendAction('reveal', { index: Number(btn.dataset.revealIdx) }));
  });
  root.querySelectorAll('[data-act]').forEach(btn => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.act;
      if (act === 'buzz') sendAction('buzz', { teamId: Number(btn.dataset.team) });
      else if (act === 'play_or_pass') sendAction('play_or_pass', { decision: btn.dataset.dec });
      else sendAction(act);
    });
  });
  root.querySelectorAll('[data-score-team]').forEach(btn => {
    btn.addEventListener('click', () => {
      sendAction('adjust_score', {
        teamId: Number(btn.dataset.scoreTeam),
        delta: Number(btn.dataset.delta)
      });
    });
  });
  root.querySelectorAll('[data-sfx]').forEach(btn => {
    btn.addEventListener('click', () => sendAction('sfx', { kind: btn.dataset.sfx }));
  });
}
