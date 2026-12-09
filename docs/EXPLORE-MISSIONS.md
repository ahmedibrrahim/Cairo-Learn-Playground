# Explore missions E1–E6 — brief for building

This brief explains the six Explore missions of the "Intro to Cairo Robot Kit" pathway, so
the platform can show them correctly. The lesson files live in
`content/kits/cairo-robot-v1/pathways/intro/`. They follow `content/CONTENT_FORMAT.md` and
`docs/LEARNING-DESIGN.md`; nothing in them needs a new file type.

## The six missions

| # | Mission (folder) | Friend (relationship) | Story | New ideas | Modules and ports |
| --- | --- | --- | --- | --- | --- |
| E1 | `e1-hello-robot` | Laila, a girl from Alexandria | A tiny lighthouse that blinks hello | Ports, uploading, sequence, delay, the robot's loop | LEDs → Port 1 |
| E2 | `e2-robot-on-the-move` | Teta Samira (grandmother) | A robot waiter for her Eid kahk | Motors, turning, `repeat` | Motors (built in), LEDs → Port 1 (bonus) |
| E3 | `e3-wave-hello` | Omar (big brother) | A flag-waving robot fan for Egypt's match | Servo angles, variables, counting | Servo → Port 4, LEDs → Port 1 |
| E4 | `e4-night-light` | Khalto Mona (aunt) | A Ramadan fanoos that lights up at sunset | Light sensor, serial plotter, `if`/`else`, comparing | LDR → Port 3, LEDs → Port 1 |
| E5 | `e5-parking-sensor` | Amm Fathy (the building's bawab) | A parking sensor for the narrow garage | Ultrasonic distance, buzzer, `else if` | Ultrasonic → Port 2, LEDs → Port 1, buzzer (built in) |
| E6 | `e6-dont-bump-me` | Khalo Khaled (uncle) | A robot for his Khan el-Khalili shop window | Sensor + motors, My Blocks (functions) | Ultrasonic → Port 2, motors and buzzer (built in) |

Every mission has the same files in `en/` and `ar/`: `story.json`, `intro.md`,
`step-1.md` to `step-5.md` (two steps per mission have a `guess`), `upgrade.md`,
`reflect.json` and `quiz.json`. Every mission has `project.json` and `images/README.md`.
E2 and E3 also have a starter program in `starters/`.

**Port map used everywhere:** LEDs Port 1 · Ultrasonic Port 2 · Light sensor Port 3 ·
Servo Port 4 (the playground's servo block only offers Port 4). Show this map on the
"Before you start" page.

## What the platform needs to do

1. **Show all six missions on the trail**, unlocking in order (E1 → E6). The Explorer badge
   is awarded when all six are finished. Design and Invent stay locked "Coming soon".
2. **Characters:** each mission has a different friend. Show their avatar and name on the
   story cards, the mission card on the trail, and in the Maker Journal entries for that
   mission. Avatars are placeholders for now (`char-<id>.png` in each mission's `images/`).
3. **Placeholders:** none of the images exist yet. Show the brand placeholder with the alt
   text for every missing image, as E1 does.
4. **Front matter:** every `intro.md` has `title`, `summary` and `image`. Steps may have
   `image`, `starter` and `guess`. No other fields are used.
5. **Rewards and journal:** nothing new; use the XP table in `docs/LEARNING-DESIGN.md`.

## Known dependency: buzzer blocks

E5 (steps 2 and 4) and E6 (step 3) use buzzer blocks named
`Buzzer: Play tone [1000] Hz for [100] milliseconds`. These blocks are **not in the
Cairo Coding Playground yet**; they need adding there, in the separate
`Cairo-Code-Platform` repo, before E5 and E6 can be completed on a real robot. Don't change
the playground from this repo. Until then, show E5 and E6 normally.

## Facts about the playground the lessons rely on

- Category and block names in the lessons are exactly as the playground shows them in English
  (for example `DC Motors Control`, `Cairo Robot: Move Motor`, `Servo: Port 4 Rotate to`,
  `LDR: Port 3 Read as Percentage`, `Ultrasonic: Port 2 Distance in cm`, `Serial Print Line`,
  `repeat 10 times`, `to do something`).
- The serial monitor has `Text` and `Plotter` views (with Line, Bars, Gauges and X-Y);
  the default speed is 115200.
- There is no "forever" block: the playground repeats the whole program. Lessons add a
  long `Delay` at the end where the robot should rest before repeating.
- `Delay`, servo angle, motor speed and LED intensity are typed numbers; variables can't be
  plugged into them. The lessons only plug variables into `repeat`, comparisons and
  `Serial Print Line`.
