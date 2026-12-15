[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) [![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/syarifuddin14okt-svg/make-fun-spot-diff-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard) [![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/syarifuddin14okt-svg/make-fun-spot-diff-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

# Twinlight Atelier — Spot the Difference

Two paintings hang side by side in a little gallery. They look identical…
almost. Somewhere in each pair the painter hid **seven differences** — a gull
that vanished, a sail that changed colour, a cat that slipped out of the
studio, an owl that appeared in the pine. Find them all.

Every scene is painted in code on a `<canvas>`: no image files, no libraries,
no network. The game is one self-contained `game/index.html` that plays
offline in desktop Chrome.

## The gallery

1. **Harbor Dawn** — gulls, sails and first light over the water
2. **The Painter's Atelier** — inside the studio where the twins were painted
3. **Market Square** — bunting, balloons and a busy fountain
4. **Observatory Garden** — starlight, fireflies and one wide-awake owl
5. **Alpine Festival** — cable cars, skiers and string lights in the snow

35 hidden differences in total — every painting
hides seven). Each scene is a data-driven drawing routine: the same code
paints both pictures, and the handful of places where the "twin" flag changes
the painting *are* the differences, so what you see is exactly what you can
click. Differences cover missing/added objects, colour changes, size changes,
and changed details (clock times, lit windows, a stopped fountain).

## How to play

- **Click** a spot in **either** picture where the two differ. A pulsing ring
  with a check mark appears on **both** pictures, the found/remaining counter
  and progress pips update, and a toast names what changed.
- Correct find **+150**. Wrong click **−40** and a mistake (clicking an
  already-found ring is forgiven). **Hint** (3 per painting) draws a dashed
  ring around a remaining difference for **−75**.
- A timer runs against each painting's par time; finishing earns a time
  bonus, +40 per unused hint, and up to **three stars**. Progress, best
  scores and the campaign total persist in `localStorage`.
- Level select (the Gallery row), pause (the paintings are covered), restart,
  and a win card per painting plus a campaign-complete state.

### Keyboard

| Key | Action |
|---|---|
| `←` `↑` `↓` `→` | Move the reticle (`Shift` = faster) |
| `Tab` | Switch reticle between pictures |
| `Enter` / `Space` | Mark at the reticle |
| `H` | Hint |
| `P` | Pause / resume |
| `R` | Restart painting |
| `N` | Next painting |
| `M` | Mute / unmute |

### Sound

All sound is synthesized with WebAudio — a chime arpeggio for a find, a low
buzz for a mistake, a sparkle for a hint, and a five-note fanfare on
completion. No audio files.

## Run it

Play in the browser (Node 22+ for the tiny static server):

```sh
node serve.ts            # http://localhost:8080
```

Or just open `game/index.html` in Chrome — it needs no server and no network.

Hand the entry in (copies `game/` + `screenshots/` to `/output` and writes
`dossier.json` via the vendored make.fun library):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshot staging for reproducible stills: `game/index.html?shot=1` … `?shot=4`
auto-starts a painting with some differences already ringed (see `shots.json`).

## Layout

- `game/index.html` — the whole game (markup, styles, scene painters, engine)
- `main.ts` — hand-in program (Node stdlib only)
- `serve.ts` — local static server (Node stdlib only)
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
- `screenshots/` — four real headless-Chrome renders of the game
- `shots.json` — the query strings that staged each screenshot

## License

MIT — see `LICENSE`.
