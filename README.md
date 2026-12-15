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

Then ask your agent: *"Make me a game where a cat delivers pizzas across rooftops at night."*

Nothing to install? [Ask Ghosty in your browser](https://www.ghosty.studio/c/new?q=Make%20me%20a%20pixel%20art%20web%20game%3A%20I%27m%20a%20cat%20delivering%20pizzas%2C%20jumping%20across%20rooftops%20at%20night.%20Every%20on-time%20delivery%20builds%20my%20combo%2C%20pigeons%20knock%20the%20pizza%20out%20of%20my%20paws%2C%20and%20it%20keeps%20getting%20faster.%20Add%208-bit%20music%2C%20make%20it%20work%20on%20phone%20and%20computer%2C%20and%20publish%20it%20so%20I%20can%20challenge%20my%20friends%20with%20the%20link.).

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

You need a Ghosty account; the free plan works.

## Ghosty Studio already works this way

Ghosty, the agent in [ghosty.studio](https://www.ghosty.studio), uses the method and the tools in this repo. Ask for a
game in the chat and Ghosty designs it, tests it and gives you the link.

**Host your games for free.** A free account publishes up to 3 games, each live for 30 days at its own `ghosty.page`
address, with HTTPS and no card. Pin one to keep it live and remove the "Made with Ghosty" badge: $5 USD the first
month, then $8 a month.

## Multiplayer

**Experimental, work in progress.** The rules are in [`multiplayer.md`](skills/web-games/multiplayer.md), and we are
still testing them.

## What's here

- [`skills/web-games`](skills/web-games): the skill and its starter game
- [`examples`](examples): two complete games, ready to deploy
- [`docs`](docs): the page

## License

MIT. See [CREDITS.md](CREDITS.md) for the projects that shaped the rules.
