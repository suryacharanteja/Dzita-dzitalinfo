<div align="center">

# ζ Dzita

**Dzitalinfo's 24/7 dev agent**

*The D is silent: say "Zita".*

![Built by](https://img.shields.io/badge/built_by-Dzitalinfo_Software_Solutions-0177AE?style=for-the-badge)
![Runs](https://img.shields.io/badge/runs-24%2F7-ED801E?style=for-the-badge)
![Platform](https://img.shields.io/badge/platform-Windows-212529?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-212529?style=for-the-badge)

</div>

---

**DZITA** stands for **D**zitalinfo **Z**ero-**I**dle **I**ntelligent **T**ech **A**rchitect.

Dzita was built by Dzitalinfo, and Charan is its founding father. Dzita is the development agent of
Dzitalinfo Software Solutions. It runs all day, every day, on an always-on machine. The team works with it
from WhatsApp and from the Dzita desktop app.

## What Dzita does

- **Works 24/7.** It runs as a background service that starts when Windows signs in. The PC never sleeps,
  and Dzita picks up again on its own after a restart or a power cut.
- **Lives on WhatsApp.** Only approved Dzitalinfo team members can talk to it.
- **Writes and ships code.** It builds features, fixes bugs, reviews code, runs tests and does research for
  our projects.
- **Asks before risky work.** Deploying, pushing to `main`, deleting, spending money, messaging anyone
  outside the team, and touching secrets all need a person's approval first.
- **Uses its own Skills & Tools library.** It offers only skills that Dzitalinfo has picked and stores
  locally. It never pulls skills from online marketplaces.
- **Remembers and learns.** It keeps the team's way of working, past decisions and project context between
  sessions.
- **Has its own desktop app.** The Dzita desktop app is fully Dzita-branded and shows the "Dzita is waking
  up..." start screen.

## Independent by design

Dzita stands on its own. Updates, telemetry, online catalogs and automatic installs are all switched off.
Nothing changes unless Dzitalinfo changes it.

## Repository layout

| Path | What it is |
|------|------------|
| `agent/`, `tools/`, `gateway/` | The agent core, its tools and the messaging gateway (WhatsApp) |
| `apps/desktop/` | The Dzita desktop app (Electron) |
| `hermes_cli/` | Command-line interface and the gateway service |
| `skills/` | Built-in skills |

Some folders and commands still use the name `hermes` from the original codebase. Renaming them would
break things, so they stay as they are.

## Credits

Dzita is built on [Hermes Agent](https://github.com/NousResearch/hermes-agent) by Nous Research, which is
released under the MIT License. The original copyright notice is kept in [LICENSE](LICENSE).

---

<div align="center">

**Dzitalinfo Software Solutions**

</div>
