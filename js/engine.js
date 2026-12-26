import { MAIN_QUESTIONS, FAST_MONEY_SETS } from './questions.js';
import { matchAnswer, matchFastMoneyAnswer } from './matcher.js';

export const ROUND_PRESETS = {
  quick: { label: 'Quick Game (3 Rounds)', multipliers: [1, 2, 3] },
  classic: { label: 'Classic TV (4 Rounds)', multipliers: [1, 1, 2, 3] },
  marathon: { label: 'Family Marathon (6 Rounds)', multipliers: [1, 1, 2, 2, 3, 3] }
};

export function shuffleArray(arr, rng = Math.random) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createInitialState(overrides = {}) {
  return {
    phase: 'setup', // setup | faceoff | play_or_pass | playing | steal | round_end | sudden_death | fast_money_intro | fast_money_p1 | fast_money_handoff | fast_money_p2 | fast_money_reveal | game_over
    mode: overrides.mode || 'auto', // 'auto' (self-play fuzzy match) | 'host' (host clicks tiles & strikes)
    preset: overrides.preset || 'classic',
    selectedCategories: overrides.selectedCategories || ['classic', 'family', 'food', 'holiday', 'everyday'],
    teams: [
      {
        id: 0,
        name: overrides.team1Name || 'Team Gold',
        color: '#f59e0b',
        score: 0
      },
      {
        id: 1,
        name: overrides.team2Name || 'Team Royal',
        color: '#38bdf8',
        score: 0
      }
    ],
    multipliers: [...(ROUND_PRESETS[overrides.preset || 'classic'].multipliers)],
    roundIndex: 0,
    multiplier: 1,
    questionPool: [],
    usedQuestionIds: [],
    currentQuestion: null,
    revealedIndices: [],
    roundBank: 0, // raw survey points before multiplier
    strikes: 0,
    controllingTeam: null,
    faceoff: {
      buzzedTeam: null,
      activeTeam: null,
      firstShotTaken: false,
      firstResult: null, // { team, answerIndex, points } | null
      winner: null,
      history: []
    },
    stealTeam: null,
    roundOutcome: null, // 'cleared' | 'stolen' | 'defended' | 'sudden_death'
    roundWinner: null,
    roundPointsAwarded: 0,
    isSuddenDeath: false,
    winnerTeam: null, // 0 | 1
    fastMoney: null,
    lastEvent: null, // { type, id, ... } for triggering SFX / overlays
    eventCounter: 0
  };
}

function emitEvent(state, type, payload = {}) {
  state.eventCounter += 1;
  state.lastEvent = { id: state.eventCounter, type, ...payload };
  return state;
}

export function buildQuestionPool(selectedCategories, customQuestions = [], rng = Math.random) {
  const catSet = new Set(selectedCategories);
  const filtered = [
    ...MAIN_QUESTIONS.filter(q => catSet.has(q.category)),
    ...customQuestions.filter(q => catSet.has('custom') || q.alwaysInclude)
  ];
  const base = filtered.length > 0 ? filtered : MAIN_QUESTIONS;
  return shuffleArray(base, rng);
}

export function startGame(config = {}, customQuestions = [], rng = Math.random) {
  const presetKey = ROUND_PRESETS[config.preset] ? config.preset : 'classic';
  const state = createInitialState({
    mode: config.mode === 'host' ? 'host' : 'auto',
    preset: presetKey,
    selectedCategories: config.selectedCategories?.length
      ? [...config.selectedCategories]
      : ['classic', 'family', 'food', 'holiday', 'everyday'],
    team1Name: (config.team1Name || 'Team Gold').trim() || 'Team Gold',
    team2Name: (config.team2Name || 'Team Royal').trim() || 'Team Royal'
  });

  state.questionPool = buildQuestionPool(state.selectedCategories, customQuestions, rng);
  state.roundIndex = 0;
  return startRound(state);
}

function drawNextQuestion(state) {
  const used = new Set(state.usedQuestionIds);
  let next = state.questionPool.find(q => !used.has(q.id));
  if (!next) {
    // Exhausted selected pool; fall back to any unused main question
    next = MAIN_QUESTIONS.find(q => !used.has(q.id)) || state.questionPool[0] || MAIN_QUESTIONS[0];
  }
  state.usedQuestionIds = [...state.usedQuestionIds, next.id];
  return next;
}

export function startRound(state) {
  const question = drawNextQuestion(state);
  const mult = state.multipliers[state.roundIndex] || 1;

  state.phase = 'faceoff';
  state.isSuddenDeath = false;
  state.multiplier = mult;
  state.currentQuestion = question;
  state.revealedIndices = [];
  state.roundBank = 0;
  state.strikes = 0;
  state.controllingTeam = null;
  state.stealTeam = null;
  state.roundOutcome = null;
  state.roundWinner = null;
  state.roundPointsAwarded = 0;
  state.faceoff = {
    buzzedTeam: null,
    activeTeam: null,
    firstShotTaken: false,
    firstResult: null,
    winner: null,
    history: []
  };

  return emitEvent(state, 'round_start', { roundNumber: state.roundIndex + 1, multiplier: mult });
}

export function swapCurrentQuestion(state) {
  if (state.revealedIndices.length > 0 && state.phase !== 'faceoff' && state.phase !== 'sudden_death') {
    return state;
  }
  const question = drawNextQuestion(state);
  state.currentQuestion = question;
  state.revealedIndices = [];
  state.roundBank = 0;
  state.strikes = 0;
  state.faceoff = {
    buzzedTeam: null,
    activeTeam: null,
    firstShotTaken: false,
    firstResult: null,
    winner: null,
    history: []
  };
  return emitEvent(state, 'question_swapped', { questionId: question.id });
}

export function buzzIn(state, teamId) {
  if (state.phase !== 'faceoff' && state.phase !== 'sudden_death') return state;
  if (teamId !== 0 && teamId !== 1) return state;
  if (state.faceoff.activeTeam !== null) return state;

  state.faceoff.buzzedTeam = teamId;
  state.faceoff.activeTeam = teamId;
  return emitEvent(state, 'buzz', { team: teamId });
}

export function resetBuzz(state) {
  if (state.phase !== 'faceoff' && state.phase !== 'sudden_death') return state;
  if (state.faceoff.firstShotTaken) return state;
  state.faceoff.buzzedTeam = null;
  state.faceoff.activeTeam = null;
  return state;
}

export function submitTextGuess(state, rawGuess) {
  const guess = (rawGuess || '').trim();
  if (!guess || !state.currentQuestion) return state;

  if (state.phase === 'sudden_death') {
    const topOnly = [state.currentQuestion.answers[0]];
    const res = matchAnswer(guess, topOnly, new Set(state.revealedIndices));
    return applyAnswerDecision(state, res.matched ? 0 : -1, guess);
  }

  const res = matchAnswer(guess, state.currentQuestion.answers, new Set(state.revealedIndices));
  if (res.alreadyRevealed) {
    return emitEvent(state, 'already_revealed', {
      index: res.index,
      text: res.answer.text,
      guess
    });
  }
  return applyAnswerDecision(state, res.matched ? res.index : -1, guess);
}

/**
 * Unified handler for both Auto-Match and Host Mode clicks.
 * answerIndex >= 0 means reveal that tile; answerIndex === -1 means wrong answer (strike/miss).
 */
export function applyAnswerDecision(state, answerIndex, rawGuess = '') {
  if (!state.currentQuestion) return state;

  // Reject revealing an already-revealed tile
  if (answerIndex >= 0 && state.revealedIndices.includes(answerIndex)) {
    return emitEvent(state, 'already_revealed', {
      index: answerIndex,
      text: state.currentQuestion.answers[answerIndex]?.text || ''
    });
  }

  if (state.phase === 'faceoff') {
    return handleFaceOffDecision(state, answerIndex, rawGuess);
  }
  if (state.phase === 'playing') {
    return handlePlayingDecision(state, answerIndex, rawGuess);
  }
  if (state.phase === 'steal') {
    return handleStealDecision(state, answerIndex, rawGuess);
  }
  if (state.phase === 'sudden_death') {
    return handleSuddenDeathDecision(state, answerIndex, rawGuess);
  }
  if (state.phase === 'round_end' && answerIndex >= 0) {
    // Allow host/players to reveal remaining tiles after round ends
    state.revealedIndices = [...state.revealedIndices, answerIndex];
    return emitEvent(state, 'reveal_remaining', { index: answerIndex });
  }

  return state;
}

function handleFaceOffDecision(state, answerIndex, rawGuess) {
  const team = state.faceoff.activeTeam;
  if (team === null) return state;

  const isHit = answerIndex >= 0 && answerIndex < state.currentQuestion.answers.length;
  const answer = isHit ? state.currentQuestion.answers[answerIndex] : null;

  state.faceoff.history.push({
    team,
    guess: rawGuess || (answer ? answer.text : 'Miss'),
    answerIndex: isHit ? answerIndex : -1,
    points: answer ? answer.points : 0
  });

  if (isHit) {
    state.revealedIndices = [...state.revealedIndices, answerIndex];
    state.roundBank += answer.points;
  }

  // Branch A: First shot of the face-off
  if (!state.faceoff.firstShotTaken) {
    state.faceoff.firstShotTaken = true;
    if (isHit && answerIndex === 0) {
      // Top answer (#1) wins face-off immediately!
      state.faceoff.winner = team;
      state.phase = 'play_or_pass';
      return emitEvent(state, 'faceoff_top_win', { team, index: 0, points: answer.points });
    }
    if (isHit) {
      state.faceoff.firstResult = { team, answerIndex, points: answer.points };
      state.faceoff.activeTeam = 1 - team;
      return emitEvent(state, 'faceoff_hit', { team, index: answerIndex, points: answer.points, nextTeam: 1 - team });
    }
    // First team missed
    state.faceoff.firstResult = null;
    state.faceoff.activeTeam = 1 - team;
    return emitEvent(state, 'faceoff_miss', { team, nextTeam: 1 - team, strikeCount: 1 });
  }

  // Branch B: Second team trying to beat firstResult
  if (state.faceoff.firstResult !== null) {
    const first = state.faceoff.firstResult;
    if (isHit && answerIndex < first.answerIndex) {
      // Higher-ranked answer beats the first team!
      state.faceoff.winner = team;
      state.phase = 'play_or_pass';
      return emitEvent(state, 'faceoff_win', { team, index: answerIndex, points: answer.points });
    }
    // Either hit a lower answer or missed -> first team wins face-off!
    state.faceoff.winner = first.team;
    state.phase = 'play_or_pass';
    return emitEvent(state, isHit ? 'faceoff_lower_hit' : 'faceoff_miss_lost', {
      team,
      winner: first.team,
      index: isHit ? answerIndex : -1,
      points: answer ? answer.points : 0,
      strikeCount: isHit ? 0 : 1
    });
  }

  // Branch C: Nobody on board yet (previous shot missed); first hit wins!
  if (isHit) {
    state.faceoff.winner = team;
    state.phase = 'play_or_pass';
    return emitEvent(state, 'faceoff_win', { team, index: answerIndex, points: answer.points });
  }

  // Another miss -> alternate back to other team
  state.faceoff.activeTeam = 1 - team;
  return emitEvent(state, 'faceoff_miss', { team, nextTeam: 1 - team, strikeCount: 1 });
}

export function choosePlayOrPass(state, decision) {
  if (state.phase !== 'play_or_pass') return state;
  const winner = state.faceoff.winner;
  if (winner !== 0 && winner !== 1) return state;

  state.controllingTeam = decision === 'pass' ? 1 - winner : winner;
  state.strikes = 0;
  state.phase = 'playing';

  // Edge case: if somehow all answers were already revealed
  if (state.revealedIndices.length >= state.currentQuestion.answers.length) {
    return awardRound(state, state.controllingTeam, 'cleared');
  }

  return emitEvent(state, 'play_or_pass', {
    winner,
    decision,
    controllingTeam: state.controllingTeam
  });
}

function handlePlayingDecision(state, answerIndex) {
  const isHit = answerIndex >= 0 && answerIndex < state.currentQuestion.answers.length;
  if (isHit) {
    const answer = state.currentQuestion.answers[answerIndex];
    state.revealedIndices = [...state.revealedIndices, answerIndex];
    state.roundBank += answer.points;

    if (state.revealedIndices.length >= state.currentQuestion.answers.length) {
      return awardRound(state, state.controllingTeam, 'cleared', { index: answerIndex, points: answer.points });
    }
    return emitEvent(state, 'correct_answer', {
      team: state.controllingTeam,
      index: answerIndex,
      points: answer.points
    });
  }

  // Strike!
  state.strikes += 1;
  if (state.strikes >= 3) {
    state.phase = 'steal';
    state.stealTeam = 1 - state.controllingTeam;
    return emitEvent(state, 'strike_three_steal', {
      team: state.controllingTeam,
      stealTeam: state.stealTeam,
      strikeCount: 3
    });
  }

  return emitEvent(state, 'strike', {
    team: state.controllingTeam,
    strikeCount: state.strikes
  });
}

function handleStealDecision(state, answerIndex) {
  const isHit = answerIndex >= 0 && answerIndex < state.currentQuestion.answers.length;
  if (isHit) {
    // Classic TV Family Feud: reveal stolen answer and award accumulated bank to stealing team
    state.revealedIndices = [...state.revealedIndices, answerIndex];
    return awardRound(state, state.stealTeam, 'stolen', {
      index: answerIndex,
      points: state.currentQuestion.answers[answerIndex].points
    });
  }

  // Failed steal -> controlling team keeps the bank!
  return awardRound(state, state.controllingTeam, 'defended', {
    strikeCount: 1,
    failedStealTeam: state.stealTeam
  });
}

function handleSuddenDeathDecision(state, answerIndex) {
  const team = state.faceoff.activeTeam;
  if (team === null) return state;

  if (answerIndex === 0) {
    const topAnswer = state.currentQuestion.answers[0];
    state.revealedIndices = [0];
    state.roundBank = topAnswer.points;
    const awarded = topAnswer.points * state.multiplier;
    state.teams[team].score += awarded;
    state.roundWinner = team;
    state.roundOutcome = 'sudden_death';
    state.roundPointsAwarded = awarded;
    state.winnerTeam = team;
    state.phase = 'round_end';
    return emitEvent(state, 'sudden_death_win', { team, points: awarded, index: 0 });
  }

  state.faceoff.activeTeam = 1 - team;
  return emitEvent(state, 'faceoff_miss', { team, nextTeam: 1 - team, strikeCount: 1 });
}

function awardRound(state, winnerTeam, outcome, extra = {}) {
  const totalAwarded = state.roundBank * state.multiplier;
  state.teams[winnerTeam].score += totalAwarded;
  state.roundWinner = winnerTeam;
  state.roundOutcome = outcome;
  state.roundPointsAwarded = totalAwarded;
  state.phase = 'round_end';

  return emitEvent(state, `round_${outcome}`, {
    winner: winnerTeam,
    points: totalAwarded,
    ...extra
  });
}

export function revealAllRemaining(state) {
  if (!state.currentQuestion) return state;
  const count = state.isSuddenDeath ? 1 : state.currentQuestion.answers.length;
  const all = [];
  for (let i = 0; i < count; i++) all.push(i);
  state.revealedIndices = all;
  return emitEvent(state, 'reveal_all');
}

export function advanceAfterRound(state) {
  if (state.phase !== 'round_end') return state;

  if (state.isSuddenDeath) {
    state.phase = 'game_over';
    state.winnerTeam = state.teams[0].score >= state.teams[1].score ? 0 : 1;
    return emitEvent(state, 'game_over', { winner: state.winnerTeam });
  }

  // More scheduled rounds left?
  if (state.roundIndex + 1 < state.multipliers.length) {
    state.roundIndex += 1;
    return startRound(state);
  }

  // Tie after final round -> Sudden Death!
  if (state.teams[0].score === state.teams[1].score) {
    const question = drawNextQuestion(state);
    state.isSuddenDeath = true;
    state.phase = 'sudden_death';
    state.multiplier = 3;
    state.currentQuestion = question;
    state.revealedIndices = [];
    state.roundBank = 0;
    state.strikes = 0;
    state.controllingTeam = null;
    state.stealTeam = null;
    state.faceoff = {
      buzzedTeam: null,
      activeTeam: null,
      firstShotTaken: false,
      firstResult: null,
      winner: null,
      history: []
    };
    return emitEvent(state, 'sudden_death_start');
  }

  // Clear winner -> offer Fast Money or Game Over
  state.winnerTeam = state.teams[0].score > state.teams[1].score ? 0 : 1;
  state.phase = 'fast_money_intro';
  return emitEvent(state, 'main_game_complete', { winner: state.winnerTeam });
}

export function skipToGameOver(state) {
  state.winnerTeam = state.teams[0].score >= state.teams[1].score ? 0 : 1;
  state.phase = 'game_over';
  return emitEvent(state, 'game_over', { winner: state.winnerTeam });
}

// ==================== FAST MONEY ====================

export function startFastMoney(state, options = {}) {
  const setIndex = typeof options.setIndex === 'number'
    ? options.setIndex % FAST_MONEY_SETS.length
    : Math.floor(Math.random() * FAST_MONEY_SETS.length);
  const chosenSet = FAST_MONEY_SETS[setIndex];
  const playingTeam = typeof options.teamId === 'number' ? options.teamId : (state.winnerTeam ?? 0);

  state.fastMoney = {
    teamId: playingTeam,
    setId: chosenSet.id,
    setName: chosenSet.name,
    questions: chosenSet.questions,
    timed: options.timed !== false,
    p1Duration: options.p1Duration || 25,
    p2Duration: options.p2Duration || 30,
    currentQ: 0,
    p1Answers: new Array(5).fill(null),
    p2Answers: new Array(5).fill(null),
    revealedRows: 0, // 0..10 for dramatic reveal (0..5 for P1, 6..10 for P2)
    targetScore: 200
  };
  state.phase = 'fast_money_p1';
  return emitEvent(state, 'fast_money_start', { player: 1 });
}

export function submitFastMoneyGuess(state, rawGuess) {
  if (!state.fastMoney) return state;
  const fm = state.fastMoney;
  const isP1 = state.phase === 'fast_money_p1';
  const isP2 = state.phase === 'fast_money_p2';
  if (!isP1 && !isP2) return state;

  const qIndex = fm.currentQ;
  const question = fm.questions[qIndex];
  const guess = (rawGuess || '').trim();
  const prevP1 = isP2 ? fm.p1Answers[qIndex] : null;

  const result = guess
    ? matchFastMoneyAnswer(guess, question, prevP1)
    : { duplicate: false, matched: false, index: -1, points: 0, text: '—', rawGuess: '' };

  if (isP2 && result.duplicate) {
    return emitEvent(state, 'fast_money_duplicate', { qIndex, guess });
  }

  const slotArr = isP1 ? fm.p1Answers : fm.p2Answers;
  slotArr[qIndex] = result;

  // Find next unanswered question (allows passing & wrapping around!)
  const nextIndex = findNextUnanswered(slotArr, qIndex);
  if (nextIndex === -1) {
    if (isP1) {
      fm.currentQ = 0;
      state.phase = 'fast_money_handoff';
      return emitEvent(state, 'fast_money_p1_done');
    } else {
      fm.currentQ = 0;
      fm.revealedRows = 0;
      state.phase = 'fast_money_reveal';
      return emitEvent(state, 'fast_money_p2_done');
    }
  }

  fm.currentQ = nextIndex;
  return emitEvent(state, 'fast_money_answered', { player: isP1 ? 1 : 2, qIndex });
}

export function passFastMoneyQuestion(state) {
  if (!state.fastMoney) return state;
  const fm = state.fastMoney;
  const isP1 = state.phase === 'fast_money_p1';
  const isP2 = state.phase === 'fast_money_p2';
  if (!isP1 && !isP2) return state;

  const slotArr = isP1 ? fm.p1Answers : fm.p2Answers;
  const nextIndex = findNextUnanswered(slotArr, fm.currentQ, true);
  if (nextIndex !== -1) {
    fm.currentQ = nextIndex;
  }
  return emitEvent(state, 'fast_money_pass', { qIndex: fm.currentQ });
}

export function finishFastMoneyTurnOnTimeout(state) {
  if (!state.fastMoney) return state;
  const fm = state.fastMoney;
  const isP1 = state.phase === 'fast_money_p1';
  const isP2 = state.phase === 'fast_money_p2';
  if (!isP1 && !isP2) return state;

  const slotArr = isP1 ? fm.p1Answers : fm.p2Answers;
  for (let i = 0; i < 5; i++) {
    if (!slotArr[i]) {
      slotArr[i] = { duplicate: false, matched: false, index: -1, points: 0, text: 'Time Up', rawGuess: '' };
    }
  }

  if (isP1) {
    fm.currentQ = 0;
    state.phase = 'fast_money_handoff';
    return emitEvent(state, 'fast_money_timeout', { player: 1 });
  } else {
    fm.currentQ = 0;
    fm.revealedRows = 0;
    state.phase = 'fast_money_reveal';
    return emitEvent(state, 'fast_money_timeout', { player: 2 });
  }
}

export function startFastMoneyPlayer2(state) {
  if (state.phase !== 'fast_money_handoff' || !state.fastMoney) return state;
  state.fastMoney.currentQ = 0;
  state.phase = 'fast_money_p2';
  return emitEvent(state, 'fast_money_start', { player: 2 });
}

export function revealNextFastMoneyCell(state) {
  if (state.phase !== 'fast_money_reveal' || !state.fastMoney) return state;
  const fm = state.fastMoney;
  if (fm.revealedRows < 10) {
    fm.revealedRows += 1;
    const isP1 = fm.revealedRows <= 5;
    const idx = isP1 ? fm.revealedRows - 1 : fm.revealedRows - 6;
    const ans = isP1 ? fm.p1Answers[idx] : fm.p2Answers[idx];
    const total = getFastMoneyRevealedTotal(fm);
    const hit200 = fm.revealedRows === 10 && total >= fm.targetScore;
    return emitEvent(state, hit200 ? 'fast_money_victory' : (ans && ans.points > 0 ? 'fast_money_ding' : 'fast_money_zero'), {
      revealedRows: fm.revealedRows,
      points: ans ? ans.points : 0,
      total
    });
  }
  return state;
}

export function getFastMoneyRevealedTotal(fm) {
  if (!fm) return 0;
  let total = 0;
  for (let i = 0; i < Math.min(5, fm.revealedRows); i++) {
    total += fm.p1Answers[i]?.points || 0;
  }
  for (let i = 0; i < Math.max(0, fm.revealedRows - 5); i++) {
    total += fm.p2Answers[i]?.points || 0;
  }
  return total;
}

export function adjustTeamScore(state, teamId, delta) {
  if (teamId !== 0 && teamId !== 1) return state;
  state.teams[teamId].score = Math.max(0, state.teams[teamId].score + delta);
  return emitEvent(state, 'score_adjusted', { team: teamId, score: state.teams[teamId].score });
}

export function setGameMode(state, mode) {
  state.mode = mode === 'host' ? 'host' : 'auto';
  return state;
}

function findNextUnanswered(arr, currentIdx, allowWrap = false) {
  for (let offset = 1; offset <= arr.length; offset++) {
    const idx = (currentIdx + offset) % arr.length;
    if (arr[idx] === null) {
      if (!allowWrap && idx === currentIdx) return -1;
      return idx;
    }
  }
  return -1;
}
