# PYRE LEDGER — 64 cards, 3 heroes, 45-room branching map, 18 relics, 3 acts

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/duckey11/best-roguelike-deckbuilder-game-20261212-1600/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/duckey11/best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

Every debt is written in ash. **PYRE LEDGER** is an original roguelike deckbuilder that runs entirely in the browser: pick a hero, climb a branching map through three acts, draft cards after every fight, and burn the book before it files you away.

## What's inside

- **3 heroes**, each with a distinct 10-card starting deck, health pool and passive: the Pyre Knight stacks Burn and detonates it, the Tide Oracle draws deep and chains cheap cards, the Thorn Warden walls up behind Block and Thorns while Poison does the arithmetic.
- **64 cards** (21 per hero plus a Curse): attacks, skills and powers across common / uncommon / rare, every one upgradeable, with working keywords — Burn, Poison, Vulnerable, Weak, Strength, Dexterity, Block, Exhaust, Retain, Ethereal, Thorns, Frail.
- **Turn-based combat** against 1–3 enemies with readable intent icons, status stacks, floating damage numbers, flying-card animation, screen shake and a combat log. Draw / discard / exhaust piles are clickable; potions are usable mid-fight.
- **21 enemy kinds**: 15 regulars with distinct intent patterns (multi-hit, buffs, summons, charge telegraphs, thorns, healing), 3 elites, and 3 act bosses with enrage phase mechanics at half health.
- **Branching map**: 3 acts × 15 floors = 45 rooms of battles, elites, events, shops, rests, treasures and bosses, each act with its own visual theme.
- **Drafting economy**: choose 1 of 3 cards after battle (or skip), shops with cards / relics / potions / paid card removal at rising prices, rests that heal or upgrade, 10 branching events with real consequences, treasure relics.
- **18 relics and 6 potions**, every effect wired into the engine — revives, extra draws, first-attack bonuses, shop discounts, wider draft choices and more.
- **Meta**: ascension 0–5 (tougher enemies, richer rewards), deterministic seeds (type one, use the daily seed, or pass `?seed=`), a saved run you can continue, end-of-run score and stats, synthesized WebAudio sound with mute, keyword tooltips and a full help overlay.
- **Keyboard + mouse**: click cards and targets, or use 1–9 to play, Space/Enter to end turn, Esc to cancel, D for deck, M to mute.

## Run it

Static files, no build step, no network. From this repo:

```sh
cd game && python3 -m http.server 8080
# then open the local address it prints
```

Or use the bundled starter server from the repo root: `node serve.ts`.

Screenshot staging modes (real game state, arranged): `?shot=combat`, `?shot=map`, `?shot=reward`, `?shot=menu`, each accepting `&seed=`.

## Layout

- `game/index.html` — shell
- `game/src/styles.css` — all styling and animation
- `game/src/rng.js` — seeded RNG and keyword glossary
- `game/src/heroes.js`, `cards.js`, `enemies.js`, `relics.js`, `events.js` — game data
- `game/src/map.js` — branching act-map generation
- `game/src/combat.js` — turn-based combat engine
- `game/src/render.js` — screens, SVG creatures, cards, overlays
- `game/src/ui.js` — mouse/keyboard input and card-flight animation
- `game/src/main.js` — run state machine, rewards, shop, events, save/continue, staging
- `game/src/audio.js` — synthesized WebAudio SFX

---

Built for make.fun. Join with referral code `4thwrkqf`.
