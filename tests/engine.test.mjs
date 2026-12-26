import test from 'node:test';
import assert from 'node:assert/strict';

import { CATEGORIES, MAIN_QUESTIONS, FAST_MONEY_SETS } from '../js/questions.js';
import { matchAnswer, matchFastMoneyAnswer } from '../js/matcher.js';
import {
  startGame,
  buzzIn,
  submitTextGuess,
  applyAnswerDecision,
  choosePlayOrPass,
  advanceAfterRound,
  startFastMoney,
  submitFastMoneyGuess,
  passFastMoneyQuestion,
  startFastMoneyPlayer2,
  revealNextFastMoneyCell,
  getFastMoneyRevealedTotal,
  adjustTeamScore
} from '../js/engine.js';

const deterministicRng = () => 0.42;

test('Question bank integrity: IDs unique, points sorted descending, valid sums', () => {
  assert.ok(MAIN_QUESTIONS.length >= 60, `Expected >=60 main questions, got ${MAIN_QUESTIONS.length}`);
  const catIds = new Set(CATEGORIES.map(c => c.id));
  const seenIds = new Set();

  for (const q of MAIN_QUESTIONS) {
    assert.ok(!seenIds.has(q.id), `Duplicate question id: ${q.id}`);
    seenIds.add(q.id);
    assert.ok(catIds.has(q.category), `Unknown category ${q.category} on ${q.id}`);
    assert.ok(q.prompt.length > 10, `Short prompt on ${q.id}`);
    assert.ok(q.answers.length >= 5 && q.answers.length <= 8, `Expected 5-8 answers on ${q.id}, got ${q.answers.length}`);

    let sum = 0;
    for (let i = 0; i < q.answers.length; i++) {
      const a = q.answers[i];
      assert.ok(a.text && a.points > 0, `Invalid answer on ${q.id}`);
      sum += a.points;
      if (i > 0) {
        assert.ok(
          a.points <= q.answers[i - 1].points,
          `Points not descending on ${q.id}: ${a.text} (${a.points}) > ${q.answers[i - 1].text} (${q.answers[i - 1].points})`
        );
      }
    }
    assert.ok(sum >= 85 && sum <= 100, `Unexpected points sum ${sum} on ${q.id}`);
  }

  assert.equal(FAST_MONEY_SETS.length, 4);
  for (const set of FAST_MONEY_SETS) {
    assert.equal(set.questions.length, 5, `Fast Money set ${set.id} should have 5 questions`);
    for (const q of set.questions) {
      assert.ok(q.answers.length >= 4, `FM question ${q.id} should have >=4 answers`);
      const sum = q.answers.reduce((acc, a) => acc + a.points, 0);
      assert.ok(sum >= 85 && sum <= 100, `FM question ${q.id} sum ${sum} out of range`);
    }
  }
});

test('Fuzzy matcher handles exact, alias, plural, typo, and already-revealed answers', () => {
  const q = MAIN_QUESTIONS.find(x => x.id === 'classic-01'); // Forget when leaving house

  // Exact & alias
  const r1 = matchAnswer('car keys', q.answers);
  assert.equal(r1.matched, true);
  assert.equal(r1.index, 0);

  // Typo tolerance
  const r2 = matchAnswer('umbrela', q.answers);
  assert.equal(r2.matched, true);
  assert.equal(r2.answer.text, 'Umbrella');

  // Slash-split partial text
  const r3 = matchAnswer('sunglasses', q.answers);
  assert.equal(r3.matched, true);
  assert.equal(r3.index, 3);

  // Already revealed detection (prevents unfair strikes)
  const r4 = matchAnswer('keys', q.answers, new Set([0]));
  assert.equal(r4.matched, false);
  assert.equal(r4.alreadyRevealed, true);
  assert.equal(r4.index, 0);

  // Clearly wrong answer
  const r5 = matchAnswer('lawnmower', q.answers);
  assert.equal(r5.matched, false);
  assert.equal(r5.alreadyRevealed, false);
});

test('Face-off #1 instant win, Play/Pass, Board Clear, and multiplier scoring', () => {
  const state = startGame(
    { mode: 'host', preset: 'quick', team1Name: 'Alpha', team2Name: 'Beta' },
    [],
    deterministicRng
  );

  assert.equal(state.phase, 'faceoff');
  assert.equal(state.multiplier, 1);

  buzzIn(state, 0);
  assert.equal(state.faceoff.activeTeam, 0);

  // Team 0 hits #1 answer -> immediately wins face-off
  applyAnswerDecision(state, 0);
  assert.equal(state.phase, 'play_or_pass');
  assert.equal(state.faceoff.winner, 0);

  // Team 0 chooses PASS -> Team 1 must play
  choosePlayOrPass(state, 'pass');
  assert.equal(state.phase, 'playing');
  assert.equal(state.controllingTeam, 1);

  // Team 1 clears remaining answers
  const totalAnswers = state.currentQuestion.answers.length;
  for (let i = 1; i < totalAnswers; i++) {
    applyAnswerDecision(state, i);
  }
  assert.equal(state.phase, 'round_end');
  assert.equal(state.roundOutcome, 'cleared');
  assert.equal(state.roundWinner, 1);
  assert.equal(state.teams[1].score, state.roundBank * 1);
  assert.equal(state.teams[0].score, 0);
});

test('Face-off rank beat, 3 strikes -> Steal success & Steal defense', () => {
  const state = startGame({ mode: 'host', preset: 'quick' }, [], deterministicRng);

  // Round 1: Team 0 buzzes, hits #3 (index 2). Team 1 beats with #2 (index 1).
  buzzIn(state, 0);
  applyAnswerDecision(state, 2);
  assert.equal(state.phase, 'faceoff');
  assert.equal(state.faceoff.activeTeam, 1);

  applyAnswerDecision(state, 1);
  assert.equal(state.phase, 'play_or_pass');
  assert.equal(state.faceoff.winner, 1);

  choosePlayOrPass(state, 'play');
  assert.equal(state.controllingTeam, 1);

  // 3 strikes trigger Steal for Team 0
  applyAnswerDecision(state, -1);
  assert.equal(state.strikes, 1);
  applyAnswerDecision(state, -1);
  assert.equal(state.strikes, 2);
  applyAnswerDecision(state, -1);
  assert.equal(state.strikes, 3);
  assert.equal(state.phase, 'steal');
  assert.equal(state.stealTeam, 0);

  // Team 0 steals with #1 (index 0)
  const expectedBank = state.roundBank * state.multiplier;
  applyAnswerDecision(state, 0);
  assert.equal(state.phase, 'round_end');
  assert.equal(state.roundOutcome, 'stolen');
  assert.equal(state.roundWinner, 0);
  assert.equal(state.teams[0].score, expectedBank);

  // Advance to Round 2 (2x multiplier) and test defended steal
  advanceAfterRound(state);
  assert.equal(state.roundIndex, 1);
  assert.equal(state.multiplier, 2);

  buzzIn(state, 1);
  // Team 1 misses first -> Team 0 hits ANY answer (#4) and wins face-off
  applyAnswerDecision(state, -1);
  assert.equal(state.faceoff.activeTeam, 0);
  applyAnswerDecision(state, 3);
  assert.equal(state.phase, 'play_or_pass');
  assert.equal(state.faceoff.winner, 0);

  choosePlayOrPass(state, 'play');
  applyAnswerDecision(state, -1);
  applyAnswerDecision(state, -1);
  applyAnswerDecision(state, -1);
  assert.equal(state.phase, 'steal');
  assert.equal(state.stealTeam, 1);

  // Team 1 fails steal -> Team 0 keeps bank * 2
  const prevScore0 = state.teams[0].score;
  const r2Points = state.roundBank * 2;
  applyAnswerDecision(state, -1);
  assert.equal(state.phase, 'round_end');
  assert.equal(state.roundOutcome, 'defended');
  assert.equal(state.roundWinner, 0);
  assert.equal(state.teams[0].score, prevScore0 + r2Points);
});

test('Tie at final round triggers Sudden Death -> top answer wins game', () => {
  const state = startGame({ mode: 'host', preset: 'quick' }, [], deterministicRng);
  // Jump to last round end with tied scores
  state.roundIndex = state.multipliers.length - 1;
  state.phase = 'round_end';
  state.teams[0].score = 200;
  state.teams[1].score = 200;

  advanceAfterRound(state);
  assert.equal(state.phase, 'sudden_death');
  assert.equal(state.isSuddenDeath, true);
  assert.equal(state.multiplier, 3);

  buzzIn(state, 0);
  applyAnswerDecision(state, -1); // Team 0 misses
  assert.equal(state.faceoff.activeTeam, 1);

  applyAnswerDecision(state, 0); // Team 1 hits #1 answer
  assert.equal(state.phase, 'round_end');
  assert.equal(state.roundOutcome, 'sudden_death');
  assert.equal(state.winnerTeam, 1);
  assert.ok(state.teams[1].score > state.teams[0].score);

  advanceAfterRound(state);
  assert.equal(state.phase, 'game_over');
});

test('Fast Money full flow including pass wrap-around, duplicate detection, and 200+ win', () => {
  const state = startGame({ mode: 'auto', preset: 'quick' }, [], deterministicRng);
  state.teams[0].score = 300;
  state.winnerTeam = 0;
  state.phase = 'fast_money_intro';

  startFastMoney(state, { setIndex: 0, timed: false, teamId: 0 });
  assert.equal(state.phase, 'fast_money_p1');

  // Pass Q1, answer Q2..Q5, wrap back to Q1
  passFastMoneyQuestion(state);
  assert.equal(state.fastMoney.currentQ, 1);

  submitFastMoneyGuess(state, 'cash');      // Q2: 42
  submitFastMoneyGuess(state, 'red');       // Q3: 34
  submitFastMoneyGuess(state, 'jacket');    // Q4: 46
  submitFastMoneyGuess(state, 'max');       // Q5: 30
  assert.equal(state.fastMoney.currentQ, 0);
  submitFastMoneyGuess(state, 'banana');    // Q1: 48 -> P1 total = 200!
  assert.equal(state.phase, 'fast_money_handoff');

  startFastMoneyPlayer2(state);
  assert.equal(state.phase, 'fast_money_p2');

  // Duplicate check on Q1 ("banana")
  const dup = matchFastMoneyAnswer('bananas', state.fastMoney.questions[0], state.fastMoney.p1Answers[0]);
  assert.equal(dup.duplicate, true);
  submitFastMoneyGuess(state, 'banana');
  assert.equal(state.lastEvent.type, 'fast_money_duplicate');
  assert.equal(state.fastMoney.currentQ, 0); // stays on Q1!

  // Valid unique P2 answers
  submitFastMoneyGuess(state, 'orange');       // Q1: 30
  submitFastMoneyGuess(state, 'credit card');  // Q2: 31
  submitFastMoneyGuess(state, 'blue');         // Q3: 28
  submitFastMoneyGuess(state, 'hat');          // Q4: 18
  submitFastMoneyGuess(state, 'bella');        // Q5: 24
  assert.equal(state.phase, 'fast_money_reveal');

  for (let i = 0; i < 10; i++) {
    revealNextFastMoneyCell(state);
  }
  assert.equal(getFastMoneyRevealedTotal(state.fastMoney), 331);
  assert.equal(state.lastEvent.type, 'fast_money_victory');

  // Text guess & score adjust sanity check
  adjustTeamScore(state, 0, -50);
  assert.equal(state.teams[0].score, 250);
});

test('Auto-Match text guess skips already-revealed answers without striking', () => {
  const state = startGame({ mode: 'auto', preset: 'quick' }, [], deterministicRng);
  state.currentQuestion = MAIN_QUESTIONS.find(q => q.id === 'classic-01');
  buzzIn(state, 0);
  submitTextGuess(state, 'keys');
  assert.equal(state.phase, 'play_or_pass');
  choosePlayOrPass(state, 'play');

  // Guess "keys" again -> should NOT add a strike
  submitTextGuess(state, 'car keys');
  assert.equal(state.lastEvent.type, 'already_revealed');
  assert.equal(state.strikes, 0);
});
