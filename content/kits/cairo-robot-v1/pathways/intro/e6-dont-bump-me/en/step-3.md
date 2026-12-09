---
title: "Make your own block: turn away"
image: e6-step-3-blocks.png
---

Stopping is good, but the robot should find a new way to go. That takes many blocks: stop, beep, back up, turn, stop. Instead of putting all of them inside the `if`, you'll make **your own block** with one short name.

1. Open `Functions` and drag the `to do something` block into an empty part of the workspace.
2. Click on `do something` and rename it to `turn away`.
3. Inside it, put:
    - `Stop Motor` 1 and `Stop Motor` 2
    - `Buzzer: Play tone` 1000 Hz for `100` milliseconds
    - both motors `Backward` at `50` %, `Delay` `500`
    - Motor 1 `Forward`, Motor 2 `Backward`, `Delay` `400` (your turn time from E2)
    - `Stop Motor` 1 and `Stop Motor` 2

![to turn away: stop, beep, back up, turn, stop](images/e6-step-3-blocks.png)

Now open `Functions` again: there is a new block called `turn away`. That's your block! Using it runs everything inside the recipe.

**Test it:** Your `turn away` block appears in the `Functions` category. (It doesn't do anything yet, because nothing uses it.)

## Not working?

- **The new block doesn't appear:** check you renamed the function and that the blocks are inside it.
- **The turn is too big or too small:** use the turn time that worked for you in E2.
