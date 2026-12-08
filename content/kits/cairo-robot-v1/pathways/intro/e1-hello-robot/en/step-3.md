---
title: Turn on a light
image: e1-step-3-blocks.png
guess:
  prompt: "Before you upload: what do you think your robot will do?"
  options:
    - The red light turns on
    - The robot starts to move
    - Nothing happens yet
---

Time for your first program: one block that turns on the red light.

1. Unplug the USB cable. Plug the **LEDs module** into **Port 1**, then plug the USB cable back in.

   **Tip:** Always unplug the USB cable before you plug in or remove a module. It keeps your robot safe.

2. In the playground's toolbox on the left, open `Cairo Robot Kit V1`, then `LEDs`.
3. Drag the `LEDs Module` block into the workspace.
4. Set it to: Port `1`, Color `Red`, State `On`, Intensity `100` %.

   ![One LEDs Module block set to Port 1, Red, On, 100%](images/e1-step-3-blocks.png)

5. Click `Verify Code` to check your program, then click `Upload` to send it to your robot. Watch the progress bar until it says the upload is done.

**Test it:** The red light on the LEDs module turns on and stays on.

## Not working?

- **The light stays off:** check that the port number in the block is the same as the port the module is plugged into.
- **The upload fails:** go back to step 2 and check the board and port.
- **The light is very dim:** check that Intensity is set to `100`.
