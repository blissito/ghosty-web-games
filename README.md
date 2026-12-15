# web-games

One sentence in, a live web game out. An open source [Agent Skill](https://agentskills.io) for Claude Code, Codex and
[Ghosty](https://www.ghosty.studio).

**[Play the games](https://blissito.github.io/ghosty-web-games/)** · [Nubes](https://nubes.ghosty.page) · [Last Light](https://last-light.ghosty.page) · [Star Catcher](https://star-catcher.ghosty.page)

![Nubes, a live multiplayer game made with Ghosty](docs/nubes.webp)

## Install

```bash
npx skills add blissito/ghosty-web-games
npm i -g @ghostystudio/cli && ghosty login
```

Then ask your agent: *"Make me a game where a lighthouse guides boats home."*

In Ghosty there is nothing to install: just ask for a game.

## What it does

1. **Designs** the game in five lines: verbs, how you lose, colors, sprites, sounds.
2. **Builds** it from a starter that already works on desktop and phone.
3. **Tests** it: a bot plays, and your agent checks screenshots, JavaScript errors and phone frame rate.
4. **Publishes** it at `https://<your-game>.ghosty.page`.

| Tool | What it does |
|---|---|
| `ghosty games sounds` | Effects and music synthesized in the browser, with no audio files |
| `ghosty cells deploy` | Publishes the game at its own URL |
| `ghosty games playtest` | Plays it on desktop and phone, and returns screenshots, errors and fps |

You need a Ghosty account; the free plan works. Free games pause after 30 days without changes.

## Multiplayer

**Experimental, work in progress.** The rules are in [`multiplayer.md`](skills/web-games/multiplayer.md), and we are
still testing them.

## What's here

- [`skills/web-games`](skills/web-games): the skill and its starter game
- [`examples`](examples): two complete games, ready to deploy
- [`docs`](docs): the page

## License

MIT. See [CREDITS.md](CREDITS.md) for the projects that shaped the rules.
