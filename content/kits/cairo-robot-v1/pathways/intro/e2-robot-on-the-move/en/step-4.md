---
title: "Drive a square with repeat"
image: e2-step-4-blocks.png
starter: e2-square.cairo
---

A square is four times "drive, then turn". Instead of building it four times, let the robot repeat it.

1. Open `Loops` and drag a `repeat 10 times` block into the workspace. Change `10` to `4`.
2. Inside it, put your "drive forward" blocks (both motors forward, `Delay` `1000`) and your "turn" blocks (one forward, one backward, your turn delay).
3. Under the `repeat` block, stop both motors and add a `Delay` of `5000`.

![repeat 4 times: drive forward, turn; then stop and wait](images/e2-step-4-blocks.png)

4. Upload and test it on the floor.

**Test it:** The robot drives a square and ends close to where it started.

## Not working?

- **The shape looks like a diamond or a spiral:** your turn is a bit too long or too short. Tune the turn delay from step 3.
- **It only drives one side:** check that both the drive blocks and the turn blocks are **inside** the `repeat` block.
- **Stuck?** Download the finished square with the button above.
