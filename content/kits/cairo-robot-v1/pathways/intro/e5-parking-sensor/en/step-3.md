---
title: "Store the distance in a variable"
image: e5-step-3-blocks.png
---

The robot will check the distance several times in one program. Instead of measuring again each time, it measures once and remembers the number in a variable.

1. Open `Variables`, then `numbers`, and create a variable called `distance`.
2. At the top of your program, add `set distance to` the `Ultrasonic: Port 2 Distance in cm` block.
3. Add `Serial Print Line` with the `distance` variable inside, and keep `Delay` `200`.

![set distance to Ultrasonic Port 2 cm, Serial Print Line distance, Delay 200](images/e5-step-3-blocks.png)

**Test it:** The plotter shows the distance just like in step 1, now coming from your `distance` variable.

## Not working?

- **`set distance to` is missing:** create the `distance` variable first.
