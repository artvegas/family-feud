# Family Feud — Two-Team Family Game Night

A broadcast-style **Family Feud** web game built for living-room family game nights with two teams, authentic rules, 3D flip tiles, synthesized TV game-show audio, and an optional second-screen **Host Remote**.

## Features

- **Two Ways to Play**
  - **Self-Play (Auto-Match)**: No dedicated host needed! Everyone joins one of the two teams, types spoken guesses, and smart fuzzy matching (aliases, plurals, typo tolerance, duplicate protection) judges answers automatically.
  - **TV Host Mode + Synced Host Remote**: One person hosts like Steve Harvey — reveal answers with clicks or keys `1`–`8`, slam strikes with `X`, or pop out **Host Remote** (`host.html`) into a second window synced live via `BroadcastChannel` while keeping the main TV screen 100% spoiler-free.
- **Authentic Family Feud Rules**
  - **Face-Off Buzzers** (`A` vs `L` keys or on-screen buzzers) with instant `#1` win and beat-the-rank logic.
  - **Play or Pass** choice after winning the Face-Off.
  - **Strikes & Steal**: 3 strikes (`XXX`) hand the opposing team one huddle-up shot to steal the entire round bank!
  - **Multipliers & Sudden Death**: Single (`1×`), Double (`2×`), Triple (`3×`) rounds, plus an automatic #1-answer **Sudden Death** tiebreaker.
  - **Fast Money Bonus Round**: 5 rapid-fire questions for two players against the clock, complete with duplicate-answer **"UH-OH!"** buzzer detection and dramatic survey reveal toward 200 points.
- **60 Curated Surveys + Custom Family Questions**
  - Five family-friendly packs: *Classic Feud*, *Family & Home*, *Food & Kitchen*, *Holiday & Party*, and *Travel & Everyday*, plus 4 replayable Fast Money sets.
  - Built-in **Custom Question Builder** (saved in `localStorage`) so you can sneak in family inside jokes.
- **Zero Dependencies & Pure Web Audio**
  - Synthesized game-show bell dings, harsh strike buzzers, podium buzzers, steal stings, and victory fanfares — works anywhere with no broken audio files.
- **TV Broadcast Mode & Full-Screen Saved PWA**
  - Zero-scroll `100dvh` horizontal widescreen layout designed for casting to living-room TVs, including a compact side-rail scoreboard layout for landscape phones and tablets.
  - Tap **📺 TV View** (or press `T`) to hide chrome and maximize the gold board & typography; Screen Wake Lock keeps your casting device awake automatically.
  - Installable full-screen Progressive Web App (`display: fullscreen`, `manifest.webmanifest`, iOS `apple-mobile-web-app-capable` + `black-translucent` edge-to-edge safe areas, and offline Service Worker).

## Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `A` | Team 1 Face-Off Buzzer |
| `L` | Team 2 Face-Off Buzzer |
| `1` – `8` | Reveal answer tile #1–#8 (Host Mode) |
| `X` | Strike / Wrong answer (Host Mode) |
| `Space` | Reveal next Fast Money answer |
| `T` | Toggle clean TV Broadcast View |
| `F` | Toggle Fullscreen |
| `M` | Mute / Unmute sound effects |
| `Esc` | Close open modal |

## Running Tests

```bash
node --test tests/engine.test.mjs
```
