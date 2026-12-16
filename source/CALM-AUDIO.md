# Calm audio guidelines for Maths Arcade

Pupils told us the music felt overstimulating. Every game, old and new, should follow these limits. The shared engine (`2-kit.js` for sound effects, `2b-music.js` for music) already applies the master level and the low-pass filters. A new game only has to keep its own song and sounds inside the numbers below.

## Levels
- **Music master level:** `MUSICLVL = 0.24` at 100% on the Music slider (the slider starts at 100%). Never raise it in a game.
- **The one exception:** the start screen, Primary menu and Secondary menu songs keep their original livelier sound and level (`CLASSICLVL = 0.55`, no filter), because zac preferred them. Do not copy that style into a game.
- **Music sits under the sound effects.** Music peaks around −25 dBFS and sound effects around −17 dBFS at the default settings.
- **Volume of one music voice (`mtone`):** the melody 0.045 to 0.07, the bass up to 0.1, a chord or pad note up to 0.026, a sparkle or twinkle up to 0.015.
- **Drums (`mnoise` and the kick):** a kick up to 0.11, a snare or slap up to 0.03, a hi-hat or shaker up to 0.01.
- **One sound effect (`tone`):** 0.03 to 0.09. A win or "level up" chime stays at 0.08 or below.
- Keep the Sound slider and the mute behaviour working. Send every sound through `sfxBus(c)` and every music note through `MUSIC.gain`, never straight to `c.destination`.

## Tempo
- **Game songs: 70 to 100 beats a minute.** Secondary songs 70 to 86. A waltz (3/4) can go up to 132 beats a minute.
- **A secret or bonus round can be a little livelier, but stays at 104 beats a minute or below.** No songs that speed up while you play, and no racing heartbeats or ticking countdown music.

## Timbre (what it sounds like)
- **Use `sine` and `triangle` waves only** for the melody, chords and sound effects. No `square` or `sawtooth` leads. A sawtooth is allowed only when it is filtered well below 1 kHz, like the claw motor hum.
- The engine puts a low-pass filter on everything: music at 2.6 kHz and sound effects at 4.2 kHz. Keep most notes below about 1.6 kHz (G6). Sparkles go no higher than about 2.5 kHz.
- **Soft attacks:** music notes fade in over 20 to 30 ms and sound effects over 15 to 20 ms. No clicks or instant stabs.

## Layers and busyness
- **At most four pitched layers at once** (for example bass, chords, melody and one extra such as a pluck), plus light percussion: a soft kick, a quiet snare and one shaker or hat.
- **Sparse percussion:** at most one hi-hat or shaker hit per beat, and never every 16th note. No sirens, alarms, buzzers or rising risers.
- Let the melody breathe: leave rests, and use long notes as well as short ones.
- Songs fade in over about 2.5 seconds, never at full volume.

## Feedback sounds
- **Correct:** two or three soft rising notes (sine or triangle), under half a second.
- **Wrong:** a gentle two-note "uh-oh" going down (sine, around 330 Hz then 262 Hz). Never a harsh buzzer. A wrong answer should not feel like a punishment.
- **Win or reward:** at most four notes and a soft held chord, about 1.5 seconds in all. No repeated fanfares, and no loud stings.
- Taps and clicks are tiny (volume 0.03 or less), because they repeat often.
- Animal or character sounds (quacks, customers) stay at 0.12 or below, filtered, and never repeat quickly.

## Checklist for a new game
1. Tempo is between 70 and 100 beats a minute (waltz up to 132), and a secret round is at 104 or below.
2. Only sine and triangle waves, apart from a sawtooth filtered below 1 kHz.
3. No more than four pitched layers plus light percussion, and at most one shaker or hat hit per beat.
4. Every volume is inside the limits above.
5. All sound goes through `sfxBus` or `MUSIC.gain`, so the sliders and mute work.
6. Listen to the game for one minute at the default settings. Nothing should make you jump, and the music should be easy to talk over.
