# Demo2 · Maths world 9 story pack (Collecting like terms)

`world9-like-terms.js` gives Maths world 9 (`WORLDS[11]`, Collecting like terms) a story and 5 candy mini-games
in AZ/EN/RU, like the story packs of worlds 1–7, instead of the old Play / Lesson first / Not now popup.

How it is loaded on demo2: the `aq-fest2` service (demo2 environment) has a variable `XZ17`. It holds a tiny
deflate-raw + base64 loader that fetches this file from GitHub **at a pinned commit** and runs it.
To change the pack: edit this file, commit, and point the loader in `XZ17` at the new commit.

Progress is saved in `S.ayx.w9`. Finishing all 5 games clears world 9 (stars, coins, XP) the same way the other packs do.
