---
title: Make it blink
image: e1-step-4-blocks.png
starter: e1-blink.cairo
guess:
  prompt: "Before you upload: your program blinks the light once. What will the robot do after that?"
  options:
    - Blink once, then stop
    - Blink again and again
    - Stay on forever
---

A program is a list of instructions. Your robot follows them **in order**, from the top block to the bottom block. This order is called a **sequence**.

To blink, the light needs to turn on, stay on for a moment, turn off, and stay off for a moment. Your robot is very fast, so you need to tell it to wait. That is what the `Delay` block does. It counts time in **milliseconds**: **1000 milliseconds = 1 second**.

1. Open `Time Control` in the toolbox and drag a `Delay` block under your `LEDs Module` block, so it snaps on. Type `500` into it.
2. Add a second `LEDs Module` block under it, set to Port `1`, Color `Red`, State `Off`.
3. Add another `Delay` block at the bottom and type `500`.

   ![LED on, Delay 500, LED off, Delay 500](images/e1-step-4-blocks.png)

4. Click `Verify Code`, then `Upload`.

Did you notice? You didn't tell the robot to blink more than once, but it keeps blinking. When your robot reaches the last block, it goes back to the first block and starts again, **forever**, until you upload a new program or unplug it. This is called the robot's **loop**.

**Test it:** The red light blinks on and off, about once every second, and doesn't stop.

## Not working?

- **The light looks like it's always on:** check that you have a `Delay` block after the `Off` block too. Without it, the light turns back on straight away, too fast to see it go off.
- **Nothing changes:** make sure all four blocks are snapped together in one stack, in the right order.
- **Stuck?** Download the finished program with the button above, open it with `Load Cairo Code file` in the playground's menu, and compare it with yours.
