---
title: "Park the car"
image: e5-step-5-park.png
---

Time to test your parking sensor the way Amm Fathy would.

1. Put a book standing up against a wall. This is the back of the garage.
2. Unplug the USB cable. Hold the robot with the sensor facing the book and push it slowly towards it, like a car parking backwards.
3. Ask someone to be the driver: can they stop the "car" just before the wall, using only the beeps, with their eyes closed?

![Pushing the robot slowly towards a book standing against a wall](images/e5-step-5-park.png)

**Test it:** The driver stops before touching the book, using only the sound.

## Not working?

- **The driver stops too late:** make the "very close" zone bigger, for example `distance < 15`.
- **The robot turns off when unplugged:** check the battery is charged and the switch is on. See [how to charge it safely](/learn/cairo-robot-v1/before-you-start#safety).
