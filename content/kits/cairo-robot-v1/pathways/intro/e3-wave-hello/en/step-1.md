---
title: "Meet the servo"
image: e3-step-1-blocks.png
guess:
  prompt: "Before you upload: when the servo is told to rotate to 90 degrees, where will the arm point?"
  options:
    - "Straight up, half-way"
    - "All the way to one side"
    - "It will spin round and round"
---

A normal motor spins round and round. A **servo** is different: you tell it an angle, and it turns there and stops. It can point anywhere from `0` to `180` degrees, like the hand of a clock that moves through half a circle.

1. Unplug the USB cable. Plug the servo module into **Port 4**, then plug the USB cable back in. The servo only works on Port 4.
2. Push the small plastic arm onto the servo's shaft.
3. Open `Cairo Robot Kit V1`, then `Servo Motor`. Drag a `Servo: Port 4 Rotate to` block into the workspace and set it to `0` degrees.
4. Add `Delay` `1000`, then another servo block at `90`, `Delay` `1000`, then one at `180`, and `Delay` `1000`.
5. Upload.

![Servo rotate to 0, Delay, 90, Delay, 180, Delay](images/e3-step-1-blocks.png)

**Test it:** The arm points to one side, then up, then to the other side, and repeats.

## Not working?

- **The servo doesn't move:** check that it is plugged into Port 4, not another port.
- **The arm points the wrong way at 90:** pull the arm off, and push it back on pointing straight up while the servo is at 90.
