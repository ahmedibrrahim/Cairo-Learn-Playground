---
title: "Decide with if and else"
image: e4-step-4-blocks.png
guess:
  prompt: "Before you upload: the room is bright and the sensor is not covered. What will the lights do?"
  options:
    - "Turn on"
    - "Stay off"
    - "Blink"
---

Now the robot will decide by itself: **if** it is darker than your sunset number, turn the lights on; **else** (otherwise), turn them off.

1. Plug the LEDs module into **Port 1**.
2. Open `Logic` and drag an `if` block under your `set light to` block. Click the small gear on the `if` block and drag `else` into it, so it has two parts.
3. From `Logic`, drag a comparison block (`=`) into the `if` slot. Put the `light` variable on the left, change `=` to `<`, and type your sunset number on the right.
4. In the **if** part (do), add two `LEDs Module` blocks: Port `1`, Red, On and Port `1`, Green, On.
5. In the **else** part, add the same two blocks set to Off.
6. Keep the `Delay` `200` at the bottom.

![set light to LDR; if light < 40 do: LEDs on; else: LEDs off; Delay 200](images/e4-step-4-blocks.png)

**Test it:** Cover the sensor: the lights turn on. Uncover it: they turn off.

## Not working?

- **The lights never turn on:** check the comparison is `<` (smaller than), not `>`.
- **The lights are always on:** your sunset number may be too high for this room. Check the graph and choose again.
- **The lights flicker on and off:** the light is close to your number. Pick a number a little further from the room's normal light.
