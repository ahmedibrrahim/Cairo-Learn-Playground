---
title: "Code: one My Block for each move"
image: d1-step-3-blocks.png
starter: d1-show-starter.cairo
---

Now turn your storyboard into code. Each part becomes a **My Block**, and the main program calls them in order, like the steps of a dance.

1. Download the starter program with the button above and open it with `Load Cairo Code file`. It has three My Blocks: `spin` (finished, as an example), `march` and `sparkle` (empty, for you to fill in).
2. Fill in `march` and `sparkle` with your own blocks.
3. Make a new My Block for each other part of your storyboard (`Functions` → `to do something`, then rename it).
4. In the main program, put your blocks in the order of your storyboard. Keep the `Delay` of `10000` at the very end, so the robot rests before the show repeats.

![Main program: march, spin, sparkle... then Delay 10000. Beside it, the My Blocks](images/d1-step-3-blocks.png)

**Test it:** Upload and watch the whole show once. Does it follow your storyboard, part by part?

## Hint

`march` could be: both motors `Forward` at `50` %, `Delay` `1000`, `Stop Motor` 1, `Stop Motor` 2.

## Hint

`sparkle` could be: `repeat 5 times` with Red On, `Delay` `100`, Red Off, Green On, `Delay` `100`, Green Off inside.

## Hint

A ring like the brass mortar: `repeat 3 times` with `Buzzer: Play tone` 800 Hz for `150` milliseconds, then `Delay` `150`.

## Not working?

- **A My Block does nothing:** check that the blocks are inside the `to ...` block, and that the main program calls it.
- **The show never ends:** remember that the robot repeats the whole program. The `Delay` `10000` at the end is the pause between shows.
