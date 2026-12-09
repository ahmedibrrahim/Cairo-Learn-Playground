---
title: "Watch the light as a graph"
image: e4-step-2-blocks.png
---

Numbers scroll past fast. A graph is easier to read.

1. In the serial monitor, switch from `Text` to `Plotter`. You'll see a line that moves as the light changes.
2. Now store the reading in a variable, so the robot can use it later. Open `Variables`, then `numbers`, and create a variable called `light`.
3. Change your program: first `set light to` the `LDR: Port 3 Read as Percentage` block, then `Serial Print Line` with the `light` variable inside, then `Delay` `200`.

![set light to LDR Port 3; Serial Print Line light; Delay 200](images/e4-step-2-blocks.png)

4. Upload and watch the graph. Cover the sensor, uncover it, shine the torch.

**Test it:** Write down two numbers:

- In normal room light, the line is around ______.
- With the sensor covered (like night), the line is around ______.

## Not working?

- **The graph is flat:** move your hand closer to the sensor, or switch the room light off and on.
- **`set light to` is missing:** create the `light` variable first; the block appears after that.
