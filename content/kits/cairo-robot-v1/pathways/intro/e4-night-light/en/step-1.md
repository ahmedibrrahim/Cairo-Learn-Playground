---
title: "Read the light"
image: e4-step-1-blocks.png
guess:
  prompt: "Before you test: when you cover the sensor with your hand, what will happen to the number?"
  options:
    - "It goes up"
    - "It goes down"
    - "It stays the same"
---

The **light sensor** (LDR) measures how much light falls on it, as a number from `0` (completely dark) to `100` (very bright).

1. Unplug the USB cable. Plug the light sensor module into **Port 3**, then plug the USB cable back in.
2. Open `Serial Communication` and drag a `Serial Print Line` block into the workspace.
3. Open `Cairo Robot Kit V1`, then `LDR Sensor`. Put an `LDR: Port 3 Read as Percentage` block inside the `Serial Print Line` block.
4. Add a `Delay` of `200` underneath.
5. Upload, then open the serial monitor and choose `Text`.

![Serial Print Line with LDR Port 3 Percentage inside, then Delay 200](images/e4-step-1-blocks.png)

**Test it:** Numbers appear about five times a second. Cover the sensor with your hand, then shine a torch on it. Watch the numbers change.

## Not working?

- **The number never changes:** check the module is in Port 3 and the block says Port `3`.
- **No numbers appear:** turn on the serial monitor. If it asks for a speed, choose `115200`.
