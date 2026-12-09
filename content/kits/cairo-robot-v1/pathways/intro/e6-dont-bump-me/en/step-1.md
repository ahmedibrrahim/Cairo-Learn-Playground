---
title: "Get ready to drive"
image: e6-step-1-blocks.png
guess:
  prompt: "Before you put it on the floor: the robot drives towards a wall, and nothing tells it to stop. What will happen?"
  options:
    - "It stops by itself"
    - "It bumps into the wall"
    - "It turns around"
---

Your robot will drive and measure at the same time.

1. Unplug the USB cable. Plug the ultrasonic module into **Port 2**, at the front of the robot, facing forward. Plug the USB cable back in.
2. Open your parking sensor program from E5, or build a new one with `set distance to` the `Ultrasonic: Port 2 Distance in cm` block, and `Serial Print Line` with `distance`.
3. Add both motors `Forward` at `50` % underneath, then `Delay` `100`.
4. Upload and open the plotter.

![set distance to Ultrasonic; Serial Print Line distance; both motors Forward 50%; Delay 100](images/e6-step-1-blocks.png)

**Test it:** Hold the robot with its wheels in the air. The wheels turn, and the plotter shows the distance changing as you point it at different things.

## Not working?

- **The distance doesn't change:** check the module is in Port 2 and facing forward.
- **The wheels don't turn:** check both `Move Motor` blocks, Motor `1` and Motor `2`, say `Forward`.
