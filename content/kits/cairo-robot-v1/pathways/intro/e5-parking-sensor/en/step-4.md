---
title: "Three zones with if, else if, else"
image: e5-step-4-blocks.png
guess:
  prompt: "Before you test: your hand is 20 cm from the sensor. What will the robot do?"
  options:
    - "A long stop beep"
    - "Short, slow beeps"
    - "Stay quiet with the green light on"
---

Amm Fathy uses three warnings: "kaman" (keep coming), "kaman" faster (careful!), and "bas!" (stop). Your sensor will use three **zones**:

| Zone | Distance | What the robot does |
| --- | --- | --- |
| Very close | less than 10 cm | Red light on, a long beep: stop! |
| Close | 10 to 30 cm | Red light off, a short beep, slowly |
| Far | more than 30 cm | Green light on, no sound |

1. Plug the LEDs module into **Port 1**.
2. Drag an `if` block under `set distance to`. Click its gear and add one `else if` and one `else`.
3. **if** `distance < 10`: LEDs Red On, Green Off, `Buzzer: Play tone` 1000 Hz for `300` milliseconds, `Delay` `100`.
4. **else if** `distance < 30`: LEDs Red Off, Green Off, `Buzzer: Play tone` 1000 Hz for `100` milliseconds, `Delay` `400`.
5. **else**: LEDs Green On, Red Off, `Delay` `200`.

![if distance < 10 ... else if distance < 30 ... else ...](images/e5-step-4-blocks.png)

The robot checks the conditions **in order**, from the top. It does the first part that is true and skips the rest.

**Test it:** Move your hand slowly towards the sensor. The beeping starts, gets faster, and becomes a long "stop!" beep when you're very close.

## Not working?

- **It always says "very close":** check the first comparison is `distance < 10`, not `distance > 10`.
- **The close zone never beeps:** make sure the `else if` part has the `< 30` comparison.
- **The beeping never stops:** the far zone (`else`) must not have a beep in it.
