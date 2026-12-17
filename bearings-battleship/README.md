# Bearings Battleship

A team class game on bearings for up to 50 players (JSMiA Book 3B §10.3).
© 2026 Mr Chang Yan Zhang and Mr Yang ShiHao, NIE (NTU, Singapore)

- **index.html**: main screen, with *Host a game* and *Join a game*.
- **host.html**: the teacher's projector screen.
- **play.html**: the students' phone screen (the QR code links here).

## How a round works

1. **Earn your shell.** Everyone answers one question. After a 3-second read-only countdown, answers open.
   The first ~40% of rounds are basic bearings: read, reverse, convert, and aim. The rest are textbook-style
   diagram problems: Classwork 1–3 and Examples 10.10, 10.11, 10.12 and 10.13. A correct answer gives +100 and a shell.
2. **Fire.** Sonar shows a pirate on the 30 × 20 km map. Students with a shell enter the **bearing** and **distance** from their
   fleet's ship and fire. Direct hit (within 1 km): +300. First hit: +200 more. A stray shell that finds a *hidden* pirate: +500.
   In the first half of the game, phones show a hint triangle (km east/west and north/south).

Questions are generated with fresh random numbers every time, so the bank never runs out (5–20 rounds per game).

**Teacher controls:** Pause/Resume (phones freeze and the timer stops), Show answer now / Fire now, and End game (at any time).
In the lobby you can also set the number of fleets (2–6), set the number of rounds, and remove a player by tapping their name.

## Try it now (test mode)

Until `js/config.js` has your Firebase details, everything runs inside one browser:
run `python3 -m http.server 8000` in this folder, then open `localhost:8000` in one tab and `localhost:8000/play.html` in others.
Press **Add 5 test players** for players that answer and fire by themselves.

## Setup for the real class (one time)

1. Firebase console → **Build → Realtime Database → Create database** (Singapore region, locked mode).
2. **Rules** tab: paste in `database.rules.json`, then click **Publish**.
3. **Project settings → Your apps → Web app → Config**: copy `apiKey`, `authDomain`, `databaseURL`, `projectId` and `appId` into `js/config.js`.
4. Add this folder to your GitHub repo and deploy as usual. Open `/bearings-battleship/` on the projector.

## Notes

- `maxPlayers` is 50 in `js/config.js`. The `count` rule in `database.rules.json` enforces the same limit, so change both together.
- The free Spark plan allows 100 simultaneous connections, so 50 phones plus the projector fits.
- There is no login. Anyone with the code can join.
- **Close room** at the end deletes that game's data.
