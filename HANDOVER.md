# Mindoza Games: handover (16 Nov 2026)

This file is for whoever continues the project, including Claude on another account. Read it first. Then read README.md and deploy/README.md.

## Where things live

| What | Where |
|---|---|
| Source code (single source of truth) | GitHub `QssAnalytic/Mindoza-games`, branch `main` |
| Live site | https://algebra-quest-production.up.railway.app |
| Hosting | Railway project **Algebra Quest** (`fea844dc-71f2-4404-9874-740b4e2b2666`) |
| API + database | Railway service `aq-api` (`251397c7-dd8f-4e9a-8418-fcfc61e40544`), Postgres in the same project |
| Admin login | Railway variables `ADMIN_USER` / `ADMIN_PASS` on `aq-api`. Never put them in the repo or a chat. |
| Game spec docs | Claude artifacts on the original account (e.g. the Bio Odyssey spec). Share or copy them across. |

## Live layers (newest last)

The page is assembled at request time. Each layer loads after the previous one:

1. **Core page.** `algebra-quest` (`38909ff8-…`) holds piece 1. Pieces 2–5 come from `aq-part2..5`.
2. **KS3 add-on.** `aq-part6..9`: Physics, Chemistry, Biology and Spanish.
3. **Patch.** `aq-patch` (`a2d1932d-…`): hats, trails, drag, Vault Game, gifts, friends, admin coin and look tools, and subjects side by side.
4. **Overlay.** `aq-ovl1` (`72070af9-…`) serves the JSON and joins in `aq-ovl2` (`bbec21cd-…`). It carries the languages and the side navigation. Rebuild it with `node deploy/build-overlay.js`.

Layers 3 and 4 are loaded by the `PATCH_JS` variable on `algebra-quest`. A clean future option is to minify `dist/index.html` from `python3 build.py`, ship it as fresh core pieces, and retire layers 2–4.

## Standing rules from the project owner

- **Languages:** everything new must ship in **English, Russian and Azerbaijani**. Add every new English string to `src/lang/*.tsv` (columns `en`, `ru`, `az`). English stays the default.
- **Game redesigns:** do them **one game at a time** and **ask for confirmation before starting the next game**.
- **Physics stories:** every Volt Voyage level must open with a short, funny story that explains the topic through real-world, applied examples. This applies to Physics only.
- **Admin password:** keep it private.

## Status

Done:
- Source rebuilt from the live site and verified.
- Languages, stage 1: the interface in EN/RU/AZ, with the picker in the top bar.
- Collapsible side navigation:
  - classes, then games, then levels;
  - overall score;
  - a stacked progress bar for each game;
  - the top game list is hidden while a game is open (always hidden on phones).
- All of the above is live and pushed.

Next, in order:
1. **Redesign the non-Maths games** into real game-style levels like the Maths worlds (each level a well-known game style). Ask before each game. Order: Excel Lab, Cell Lab, Volt Voyage (with the funny stories), Atom Forge, Bio Odyssey, ¡Vamos!. Ask the owner whether Physics should go first, since the stories request is Physics-only.
2. **Languages, stage 2:** translate the game content (questions, hints, lessons). Do the Maths content separately. Redesigned games ship in all 3 languages from the start. In ¡Vamos!, explain in the player's language and keep the Spanish words in Spanish.
3. **Known issue:** Cell Lab levels 2–3 Vault Game questions are sometimes only 2-choice. This is live behaviour and has not been fixed yet.

## Working locally

```
python3 build.py http://127.0.0.1:3999 test.html   # page against a local API
DATABASE_URL=... ADMIN_USER=... ADMIN_PASS=... PORT=3999 bun api/api.ts
node tests/features.test.js && node tests/admin-tools.test.js   # needs playwright
```
