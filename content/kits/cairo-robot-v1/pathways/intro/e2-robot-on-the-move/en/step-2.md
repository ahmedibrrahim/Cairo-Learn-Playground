---
title: "Drive forward, then stop"
image: e2-step-2-blocks.png
---

To drive straight, both wheels must turn forward at the same time.

1. Make a stack of: `Move Motor` 1 `Forward` 100 %, `Move Motor` 2 `Forward` 100 %, `Delay` `1000`.
2. Then stop both wheels: `Stop Motor` 1, `Stop Motor` 2.
3. Add a `Delay` of `5000` at the bottom.

![Both motors forward, Delay 1000, stop both, Delay 5000](images/e2-step-2-blocks.png)

Why the long delay at the end? Remember from E1: your robot repeats your program forever. The 5-second rest gives you time to pick it up before it drives again.

4. Upload, unplug the USB cable, and put the robot on the floor.

**Test it:** The robot drives forward for one second, then stops. Change the first `Delay` to `2000`. Does it go twice as far?

## Not working?

- **It drives in a circle:** one motor is turning backward. Check that both blocks say `Forward`.
- **It goes backward:** set both motors to `Backward`... or turn the robot around. Then tell everyone that's the new front!
- **It doesn't move on the floor:** check the battery is charged and the switch is on. See [how to charge it safely](/learn/cairo-robot-v1/before-you-start#safety).
