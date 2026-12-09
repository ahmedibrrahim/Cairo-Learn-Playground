---
title: "Stop before the wall"
image: e6-step-2-blocks.png
---

Now let the robot decide: if something is close, stop. Else, keep driving.

1. Under `set distance to`, add an `if` block with an `else` part (click the gear).
2. **if** `distance < 15`: `Stop Motor` 1 and `Stop Motor` 2.
3. **else**: both motors `Forward` at `50` %.
4. Keep `Delay` `100` at the bottom.

![if distance < 15: stop both motors; else: both motors forward 50%; Delay 100](images/e6-step-2-blocks.png)

5. Upload, unplug the USB cable, and put the robot on the floor facing a wall, about 1 metre away.

**Test it:** The robot drives towards the wall and stops before it touches it. Put your hand in front of it, then take it away: it stops, then drives again.

## Not working?

- **It bumps the wall anyway:** make `15` bigger, like `25`. The robot needs time to stop.
- **It never moves:** something may be in front of the sensor, or the number is too big. Check the plotter.
