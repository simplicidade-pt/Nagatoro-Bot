# Beacon

Beacon is a modern, **multipurpose Discord utility, moderation, and media bot** built with **discord.js v14**, **Mongoose 9**, and **Node.js 22+**.

All legacy/deprecated HTTP and scraping libraries (`request`, `node-fetch`, `weather-js`, `random-puppy`, `novelcovid`, `lyrics-finder`, `wikijs`, `canvas`, `moment`, `ytdl-core`, `discord-player` v5) have been removed in favor of Node.js built-in APIs (`fetch`, `AbortSignal.timeout`) and Discord native timestamps — resulting in **0 npm audit vulnerabilities** across a lean 4-dependency footprint.

## Features

- **Moderation & Logging** — Ban, unban, kick, timeout, warn, purge, pin, voice-channel disconnect, and configurable moderation/welcome channels backed by MongoDB.
- **Utilities & Information** — Ping/latency checks, server info, user info (with native Discord timestamps), member counts, weather forecasts (Open-Meteo), Wikipedia summaries, COVID-19 statistics, and Discord Voice Activities.
- **Media & Images** — Cat, dog, food, and meme image commands using native `fetch`, plus lyrics lookup (`b!lyrics <artist> - <title>`).
- **Community Commands** — Randomized Q&A, rock-paper-scissors, emojify, truth/dare prompts, and interactive commands.

## Project Structure

```text
├── .github/workflows/     # Node.js CI (22.x / 24.x) & CodeQL v3
├── scripts/
│   └── check.js           # Syntax validation script (`npm run check`)
└── src/
    ├── config/            # colors.json, emojis.json, settings.json
    ├── core/              # database.js, embed.js, http.js (native fetch)
    ├── events/            # Discord client event handlers
    ├── handlers/          # Dynamic command loader & music interface
    ├── models/            # Mongoose schemas
    ├── files/             # Static prompt datasets
    ├── commands/          # Modular commands by category
    └── index.js           # Entry point, presence, help router, graceful shutdown
```

## Commands

Use **`b!help`** to view the command directory:

| Category | Help Command |
| :--- | :--- |
| Moderation & Settings | `b!cmds moderation` |
| Utilities & Fun | `b!cmds entertainment` |
| Miscellaneous | `b!cmds miscellaneous` |
| Pictures | `b!cmds pictures` |
| Activities | `b!cmds activity` |
| Interactions | `b!cmds emotes` |
| Music & Lyrics | `b!cmds music` |

## Requirements

- **Node.js** `>=22.0.0`
- **MongoDB** connection URI (optional if you only use stateless commands)
- A Discord bot token with **Server Members** and **Message Content** intents enabled in the [Discord Developer Portal](https://discord.com/developers/applications)

## Setup

```bash
npm install
cp .env.example .env
# Edit .env with your DISCORD_TOKEN and MONGO_URL
npm start
```

## Scripts

- `npm start` — Start the bot (`node src/index.js`)
- `npm run check` — Syntax-check all JavaScript files under `src/`

## License

Released under the [MIT License](LICENSE).
