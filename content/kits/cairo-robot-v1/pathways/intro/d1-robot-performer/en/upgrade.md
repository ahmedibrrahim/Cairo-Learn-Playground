---
title: "Upgrade: curtain up!"
---

Real shows start when the lights go down. Make your robot wait for its cue.

- Plug the light sensor into **Port 3** (from E4).
- At the start of the main program, add an `if` block: only if the light is low (someone covers the sensor, like the curtain going down), play the show.
- In the `else` part, keep the robot still with a short `Delay`.

**Test it:** The robot waits quietly. When you cover the light sensor with your hand, the show begins.
