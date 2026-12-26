const STOP_WORDS = new Set([
  'a', 'an', 'the', 'my', 'your', 'their', 'his', 'her', 'our', 'its',
  'to', 'of', 'in', 'on', 'for', 'with', 'at', 'by', 'from', 'about',
  'is', 'are', 'was', 'were', 'be', 'being', 'been', 'do', 'does',
  'some', 'someone', 'something', 'people', 'person', 'thing', 'things',
  'it', 'they', 'them', 'you', 'we', 'i', 'me', 'get', 'getting', 'go',
  'going', 'have', 'having', 'make', 'making', 'too', 'very', 'just', 'all', 'up'
]);

const NO_SINGULARIZE = new Set([
  'gas', 'bus', 'glass', 'dress', 'boss', 'kiss', 'pass', 'grass', 'class',
  'moss', 'loss', 'chess', 'less', 'mess', 'plus', 'status', 'christmas',
  'tires', 'series', 'species', 'news', 'always', 'yes', 'his', 'this', 'us'
]);

export function normalizeText(str) {
  if (!str || typeof str !== 'string') return '';
  return str
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['’`]/g, '')
    .replace(/[/\\\-_.,!?():;"+]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function singularize(word) {
  if (!word || word.length <= 3 || NO_SINGULARIZE.has(word)) return word;
  if (word.endsWith('ies') && word.length > 4) {
    return word.slice(0, -3) + 'y';
  }
  if (word.endsWith('oes') && word.length > 4) {
    return word.slice(0, -2);
  }
  if (/(ches|shes|xes|zes|sses)$/.test(word) && word.length > 4) {
    return word.slice(0, -2);
  }
  if (word.endsWith('s') && !word.endsWith('ss') && !word.endsWith('us') && !word.endsWith('is')) {
    return word.slice(0, -1);
  }
  return word;
}

export function tokenize(str, stripStopWords = true) {
  const norm = normalizeText(str);
  if (!norm) return [];
  const raw = norm.split(' ').filter(Boolean);
  const filtered = stripStopWords ? raw.filter(t => !STOP_WORDS.has(t)) : raw;
  const tokens = (filtered.length > 0 ? filtered : raw).map(singularize);
  return [...new Set(tokens)];
}

export function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const prev = new Array(b.length + 1);
  const curr = new Array(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + cost
      );
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

function fuzzyTokenMatch(t1, t2) {
  if (t1 === t2) return 1.0;
  if (t1.length >= 4 && t2.length >= 4) {
    const maxDist = Math.min(t1.length, t2.length) >= 7 ? 2 : 1;
    const dist = levenshtein(t1, t2);
    if (dist <= maxDist) {
      return 1 - dist / Math.max(t1.length, t2.length);
    }
  }
  return 0;
}

function scorePhrasePair(guessNorm, guessTokens, candidateRaw) {
  const candNorm = normalizeText(candidateRaw);
  if (!candNorm) return 0;
  if (guessNorm === candNorm) return 1.0;

  // Compact match ignoring spaces (e.g., "spider man" vs "spiderman", "icecream" vs "ice cream")
  const guessCompact = guessNorm.replace(/\s+/g, '');
  const candCompact = candNorm.replace(/\s+/g, '');
  if (guessCompact === candCompact && guessCompact.length >= 3) return 0.98;

  const candTokens = tokenize(candidateRaw, true);
  if (!guessTokens.length || !candTokens.length) return 0;

  // Exact normalized token-set equality
  if (
    guessTokens.length === candTokens.length &&
    guessTokens.every(t => candTokens.includes(t))
  ) {
    return 0.96;
  }

  // Overall Levenshtein for single-word / short phrase typos
  if (guessCompact.length >= 4 && candCompact.length >= 4) {
    const maxLen = Math.max(guessCompact.length, candCompact.length);
    const dist = levenshtein(guessCompact, candCompact);
    const sim = 1 - dist / maxLen;
    if (sim >= 0.78) {
      return Math.min(0.94, sim + 0.08);
    }
  }

  // Token-level overlap (handles "chocolate chip cookies" matching "cookies", or "car keys" matching "keys")
  let matchedCand = 0;
  let matchedGuess = 0;

  for (const ct of candTokens) {
    let best = 0;
    for (const gt of guessTokens) {
      best = Math.max(best, fuzzyTokenMatch(gt, ct));
    }
    if (best >= 0.75) matchedCand += best;
  }

  for (const gt of guessTokens) {
    let best = 0;
    for (const ct of candTokens) {
      best = Math.max(best, fuzzyTokenMatch(gt, ct));
    }
    if (best >= 0.75) matchedGuess += best;
  }

  const candCoverage = matchedCand / candTokens.length;
  const guessCoverage = matchedGuess / guessTokens.length;

  // All candidate tokens present in guess (e.g. "extra pepperoni" -> "pepperoni")
  if (candCoverage >= 0.85 && guessTokens.length <= candTokens.length + 3) {
    return 0.86 + 0.08 * guessCoverage;
  }

  // All guess tokens present in candidate (e.g. "remote" -> "TV Remote")
  if (guessCoverage >= 0.85 && guessTokens.some(t => t.length >= 3)) {
    // Prevent 1 tiny generic word matching a long specific phrase unless meaningful
    if (guessTokens.length === 1 && candTokens.length >= 3 && guessTokens[0].length < 4) {
      return 0.5;
    }
    return 0.80 + 0.10 * candCoverage;
  }

  // Harmonic mean of bidirectional coverage
  if (candCoverage > 0 && guessCoverage > 0) {
    const f1 = (2 * candCoverage * guessCoverage) / (candCoverage + guessCoverage);
    return f1 * 0.9;
  }

  return 0;
}

function getCandidatePhrases(answer) {
  const phrases = [answer.text];
  // Also split slash-separated parts of the display text (e.g., "Wallet / Purse")
  if (answer.text.includes('/')) {
    answer.text.split('/').forEach(part => {
      const trimmed = part.trim();
      if (trimmed) phrases.push(trimmed);
    });
  }
  // Remove parenthetical qualifiers as an extra candidate (e.g., "Carrots (for Reindeer)" -> "Carrots")
  if (answer.text.includes('(')) {
    const stripped = answer.text.replace(/\([^)]*\)/g, '').trim();
    if (stripped) phrases.push(stripped);
  }
  if (Array.isArray(answer.aliases)) {
    for (const alias of answer.aliases) {
      if (alias) phrases.push(alias);
    }
  }
  return phrases;
}

export function matchAnswer(guess, answers, revealedIndices = new Set()) {
  const guessNorm = normalizeText(guess);
  if (!guessNorm || !Array.isArray(answers) || answers.length === 0) {
    return { matched: false, index: -1, alreadyRevealed: false, answer: null, confidence: 0 };
  }

  const guessTokens = tokenize(guess, true);
  const revealedSet = revealedIndices instanceof Set ? revealedIndices : new Set(revealedIndices);

  let bestUnrevealed = { index: -1, score: 0 };
  let bestRevealed = { index: -1, score: 0 };

  answers.forEach((answer, index) => {
    const phrases = getCandidatePhrases(answer);
    let maxScore = 0;
    for (const phrase of phrases) {
      const s = scorePhrasePair(guessNorm, guessTokens, phrase);
      if (s > maxScore) maxScore = s;
    }
    if (revealedSet.has(index)) {
      if (maxScore > bestRevealed.score) {
        bestRevealed = { index, score: maxScore };
      }
    } else {
      if (maxScore > bestUnrevealed.score) {
        bestUnrevealed = { index, score: maxScore };
      }
    }
  });

  const THRESHOLD = 0.72;

  // Prefer unrevealed match if it clears threshold and isn't clearly worse than an exact revealed match
  if (bestUnrevealed.score >= THRESHOLD && bestUnrevealed.score >= bestRevealed.score - 0.08) {
    return {
      matched: true,
      index: bestUnrevealed.index,
      alreadyRevealed: false,
      answer: answers[bestUnrevealed.index],
      confidence: bestUnrevealed.score
    };
  }

  if (bestRevealed.score >= THRESHOLD) {
    return {
      matched: false,
      index: bestRevealed.index,
      alreadyRevealed: true,
      answer: answers[bestRevealed.index],
      confidence: bestRevealed.score
    };
  }

  return { matched: false, index: -1, alreadyRevealed: false, answer: null, confidence: 0 };
}

export function matchFastMoneyAnswer(guess, question, previousResult = null) {
  const guessNorm = normalizeText(guess);
  if (!guessNorm) {
    return { duplicate: false, matched: false, index: -1, points: 0, text: '' };
  }

  const res = matchAnswer(guess, question.answers, new Set());

  // Duplicate check against Player 1's answer
  if (previousResult) {
    if (res.matched && previousResult.matched && res.index === previousResult.index) {
      return { duplicate: true, matched: false, index: res.index, points: 0, text: guess.trim() };
    }
    const prevNorm = normalizeText(previousResult.rawGuess || previousResult.text || '');
    if (prevNorm && (guessNorm === prevNorm || scorePhrasePair(guessNorm, tokenize(guess, true), prevNorm) >= 0.85)) {
      return { duplicate: true, matched: false, index: -1, points: 0, text: guess.trim() };
    }
  }

  if (res.matched) {
    return {
      duplicate: false,
      matched: true,
      index: res.index,
      points: res.answer.points,
      text: res.answer.text,
      rawGuess: guess.trim()
    };
  }

  return {
    duplicate: false,
    matched: false,
    index: -1,
    points: 0,
    text: guess.trim(),
    rawGuess: guess.trim()
  };
}
