---
title: "Make a turn"
image: e2-step-3-blocks.png
guess:
  prompt: "Before you upload: one wheel forward, one wheel backward. What will the robot do?"
  options:
    - "Drive forward"
    - "Turn on the spot"
    - "Stay still"
---

To turn on the spot, the wheels turn in **opposite directions**: one forward and one backward.

1. Make a new stack: `Move Motor` 1 `Forward`, `Move Motor` 2 `Backward`, both at 100 %.
2. Add a `Delay` of `400`, then `Stop Motor` 1 and `Stop Motor` 2, then `Delay` `3000`.
3. Upload and test it on the floor.

![Motor 1 forward, Motor 2 backward, Delay 400, stop both](images/e2-step-3-blocks.png)

Now tune it: we want a **quarter turn** (90°), like the corner of a square. If the robot turns too far, make the delay smaller. If it doesn't turn enough, make it bigger. Try `300`, `400`, `500`...

**Test it:** The robot turns about a quarter of a circle and stops. Write down your best number: ______ milliseconds.

## Not working?

- **It spins too far even at 200:** lower both speeds to `60` % and tune again. Slower turns are easier to control.
- **The turn changes every time:** that's normal! Batteries and floors change things. Pick the number that works most of the time.
