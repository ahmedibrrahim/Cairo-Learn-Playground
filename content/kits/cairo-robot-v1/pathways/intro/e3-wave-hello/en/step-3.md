---
title: "A quick wave"
image: e3-step-3-blocks.png
starter: e3-wave.cairo
---

A real fan waves fast and only a little, not from one side all the way to the other.

1. Start a new program. Drag a `repeat 10 times` block from `Loops` and change `10` to `3`.
2. Inside it, put: servo to `45`, `Delay` `300`, servo to `135`, `Delay` `300`.
3. Under the `repeat` block, put the servo back to `90` and add `Delay` `3000`, so the flag rests standing up.

![repeat 3 times: servo 45, Delay 300, servo 135, Delay 300; then servo 90, Delay 3000](images/e3-step-3-blocks.png)

4. Upload.

**Test it:** The flag waves quickly three times, rests for 3 seconds, then waves again. Try changing `300` to `200`. Is it more exciting?

## Not working?

- **The flag barely moves:** the delays are too short for the servo to get there. Try at least `200`.
- **Stuck?** Download the finished wave with the button above.
