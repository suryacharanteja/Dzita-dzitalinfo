# Contributing to Dzita

Dzita is the 24/7 dev agent of **Dzitalinfo Software Solutions**. The Dzitalinfo team builds and maintains it.

## Who can change Dzita

- **Dzitalinfo team members** make changes directly, following the rules below.
- **Anyone outside the team:** open an [issue](../../issues) first to describe the bug or idea. Please don't send a
  pull request before we have agreed on the change in an issue.

## Ground rules

1. **Dzita stays independent.** Don't add update checks, telemetry, online skill marketplaces or automatic
   installs. Dzita only uses its own local Skills & Tools library.
2. **Keep the Dzita brand.** Show the name "Dzita" (D silent, "Zita") and use the brand colors: blue `#0177AE`,
   orange `#ED801E` and dark `#212529`. Folders and commands named `hermes` keep that name, because renaming
   them would break things.
3. **Safety rules come first.** Dzita must ask a person before it deploys, pushes to `main`, deletes anything,
   spends money, messages anyone outside the team, or touches secrets. Don't weaken these checks.
4. **This repository is public.** Never commit:
   - `.env` files, API keys, tokens or login files
   - WhatsApp session data or phone numbers
   - client code or client data
   - anything from the Dzitalinfo handbook that is not meant to be public
5. **Keep the license.** Dzita is built on Hermes Agent (MIT). The [LICENSE](LICENSE) file and its copyright
   notice must stay.

## Making a change (team)

1. Make the change on the Dzita machine.
2. Rebuild and test the desktop app with the Dzitalinfo rebuild script, then check that Dzita still replies on
   WhatsApp.
3. Commit with a message that starts with `Dzita:`, for example `Dzita: add invoice skill`.
4. Run the secret scan and read its result before you push.
5. Push to `main`.

## Style

- Python: follow the style of the code around your change.
- Desktop app (TypeScript/React): follow the style of the code around your change.
- Write commit messages and documentation in plain English.

---

**Dzitalinfo Software Solutions**
