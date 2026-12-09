---
title: "Meet the motors"
image: e2-step-1-blocks.png
guess:
  prompt: "Before you upload: what do you think will happen?"
  options:
    - "Both wheels turn"
    - "Only one wheel turns"
    - "The robot beeps"
---

Your robot has two motors, one for each wheel. In the playground they are called **Motor 1** and **Motor 2**. Let's find out which is which.

1. Hold your robot in your hand or rest it on a box so **the wheels don't touch anything**. This keeps it from driving off the table.
2. Open `Cairo Robot Kit V1`, then `DC Motors Control`. Drag a `Cairo Robot: Move Motor` block into the workspace.
3. Set it to motor `1`, Direction `Forward`, Speed `100` %.
4. Add a `Delay` block (from `Time Control`) of `1000`, then a `Cairo Robot: Stop Motor` block set to `1`, then another `Delay` of `1000`.
5. Click `Verify Code`, then `Upload`.

![Move Motor 1 forward, Delay, Stop Motor 1, Delay](images/e2-step-1-blocks.png)

**Test it:** One wheel turns for one second, stops for one second, and repeats. Is Motor 1 the left wheel or the right wheel? Change the block to motor `2` and check the other one.

**Tip:** Write it down: Motor 1 = ______ wheel, Motor 2 = ______ wheel. You'll need it for turning.

## Not working?

- **No wheel turns:** check that the robot is switched on and the upload finished.
- **The wheel turns the wrong way:** try Direction `Backward`. Each motor can turn both ways.
