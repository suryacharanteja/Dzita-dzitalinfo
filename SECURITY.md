# Security Policy

Dzita is the 24/7 dev agent of **Dzitalinfo Software Solutions**. We take its security seriously, because it
works with our code and runs all day.

## Reporting a vulnerability

**Please don't report security problems in a public issue.**

Report them privately through GitHub instead:

1. Open the [Security tab](../../security) of this repository.
2. Click **Report a vulnerability**.
3. Describe the problem, how to reproduce it, and what an attacker could do with it.

Only the Dzitalinfo team can see these reports. We'll reply as soon as we can, and we'll tell you when it's
fixed.

## What's in scope

- The Dzita agent and its tools (`agent/`, `tools/`)
- The messaging gateway, including WhatsApp access control (`gateway/`)
- The Dzita desktop app (`apps/desktop/`)
- Ways to get around Dzita's approval rules (deploys, pushes to `main`, deletes, spending, messages to people
  outside the team, access to secrets)
- Secrets, keys or personal data that were committed to this repository by mistake

## Out of scope

- Problems that need someone to already control the Dzita machine or a team member's account
- Problems in the original Hermes Agent code that Dzita doesn't use

## How Dzita is protected

- Only approved Dzitalinfo team members can talk to Dzita on WhatsApp.
- Dzita asks a person before risky actions.
- Updates, telemetry, online marketplaces and automatic installs are switched off.
- Keys and logins are kept on the Dzita machine and are never stored in this repository.

---

**Dzitalinfo Software Solutions**
