---
name: web-games
description: >-
  Build a playable web game from one sentence and publish it at its own URL on Ghosty. Use it whenever someone asks for a game, minigame, arcade, platformer, puzzle, trivia or "something like GTA / Mario", before writing any code. Three steps - design, build from a tested starter with a sound kit, polish with a real playtest on desktop and phone. Multiplayer and rankings are experimental.
license: MIT
metadata:
  audience: team
  capability: "hacer un juego que se juegue en el navegador"
---

# web-games: design → build → polish, live at its own URL

Every game is its own web app at `https://<slug>.ghosty.page`. Write the game's text and your replies in the
person's language.

## Your tools

Same tools, two doors. If you have the tools on the left, use them. Otherwise use the terminal.

| What for | Ghosty agent | Claude Code, Codex, Cursor… |
|---|---|---|
| Sound kit | `game_sounds` | `ghosty games sounds --style 8bit --events coin,hit,gameover` |
| Publish | `site_publish` with `html` = your `index.html` | `ghosty cells deploy ./my-game --app my-game` |
| Playtest | `game_playtest` with the `url` | `ghosty games playtest my-game` |

Terminal setup, once: `npm i -g @ghostystudio/cli && ghosty login` (the person signs in; never ask for their
password). To update a game, publish again with the **same slug**: the URL does not change.

Ghosty agent without `site_publish` (visitor with no account): send only the `<section>` with
`page_section_set`, 80 KB max. Also use it when the game goes INSIDE a business page.

## Step 1: design (5 lines, for you, before coding)

1. **Fantasy and verbs**: who the player is and what they do (catch, dodge, jump, shoot).
2. **Loop and how you lose**: what scores, what hurts, how it gets harder.
3. **Palette of 3–5 colors, one role each**: background, hero, danger, reward, accent. Danger and reward must
   read without text.
4. **Sprites**: what you draw and which way moving things point.
5. **Sounds per event**: scoring, getting hit, losing.

If they did not ask for a specific mechanic, **the first obvious idea is banned**: give it a twist (dodge → dodge
AND catch with a combo). One mechanic, one screen, one clear way to lose.

**"Like GTA / Mario / Minecraft"**: take the genre, pace and feel. Never the names, characters, maps, logos or
sounds. Write one line on how yours differs. Always deliver a game with a start, a rising challenge and an end,
never a plan.

## Step 2: build from `starter/`

Copy `starter/` and edit `public/index.html`. Change the id `jg` (section, CSS and `jgDebug`) to your own, the
title, the description and the page background, then **rewrite the `GAME` block** (`C`, `reset`, `begin`, `lose`,
`botDir`, `update`, `draw*`). Paste the sound kit where the file says `SOUND KIT`.

Already solved there, do not rewrite it:

- Full screen with no scroll, counting the "Made with Ghosty" strip (`--gs-brand-h`).
- Fixed world scaled with `ResizeObserver` and DPR (max 2).
- One `requestAnimationFrame`, `dt ≤ 1/30`, paused when hidden.
- Named actions shared by keyboard, drag and buttons.
- Trauma shake, hitstop, flash, particles, popping numbers, mute button.
- `#gs-autoplay`: a bot plays, so the playtest sees the game in motion. Keep `botDir` working.
- `window.<id>Debug`: `render_game_to_text`, `advanceTime`, `press`.

There is no Tailwind, only the utility classes in the `<style>`. Any other class, you write.

**Art.** Draw everything on the canvas, no external images. Characters and enemies need a silhouette you would
recognize in solid black: no emoji, no rectangles. Moving things point where they go (`Math.atan2(vy, vx)`). HUD
text ≥ 18 px.

**Feel.** Every hit or point fires 5–8 responses within ~100 ms: sound, particles, shake, flash, number, squash.
Shake (`kick`): pickup 0.15, hit 0.4, explosion 0.7. Platformers: coyote time 0.08–0.12 s, jump buffer 0.10–0.15 s.

**60 fps on a mid-range phone.** Inside the loop, never `shadowBlur`, `ctx.filter` or `create*Gradient`: paint glow
once on an offscreen canvas and reuse it with `drawImage`. No `backdrop-filter` over the game. At most 150
additive particles. Three.js only if the game IS 3D; pin the version.

**Touch.** Pointer Events, buttons ≥ 44 px, `touch-action: none`, and release the control on `pointercancel`.

Sounds are original, never copied from a commercial game.

## Step 3: polish with the playtest

Publish, then run the playtest. It returns desktop and phone screenshots at ~1 s and ~6 s, JS errors, scroll and
phone fps. Look at the screenshots and check:

- it fills the screen, with no vertical scroll;
- hero, danger and reward read without text;
- moving things point where they go;
- by 6 s there is score, enemies and effects;
- zero JS errors and ≥ 45 fps on the phone. If it says slow ("LENTO"), fix that first.

Test the controls too: with `<id>Debug`, state before → `press` + `advanceTime` → state after, and restart after
losing. Never edit the state by hand to make it pass. If something fails, do one round of fixes and test again.

## Deliver (2–3 lines)

What the game is, how to play it on keyboard and phone, the URL, and one idea for the next version. On a free
account, also say that the game stays live for 30 days unless they pin it (3 unpinned games per account). If something did
not pass, say so.

## Multiplayer, rankings and cloud saves: EXPERIMENTAL

Only if they ask. Read `multiplayer.md` first, and tell the person it is experimental. If they did not ask, build
single-player and offer it when you deliver.
