---
title: Design Laila's lighthouse signal
image: e1-step-5-heartbeat.png
---

Now you are the designer. Real lighthouses each have their own blinking pattern, so sailors know which lighthouse they are looking at. Design a signal for Laila's lighthouse: use both lights, change the delays and play with the intensity.

You can change the order of blocks, add more of them, or right-click a block and choose `Duplicate` to copy it.

### Ideas to try

| Pattern | How it works |
| --- | --- |
| Heartbeat | Red on 100, off 100, on 100, off 700 (all in milliseconds) |
| Traffic light | Green on for 3000, then off; red on for 3000, then off |
| Police lights | Red and green take turns, 150 milliseconds each |
| Sleepy light | Red at intensity 100, then 50, then 10, with a delay between each |

![A heartbeat pattern made with LEDs Module and Delay blocks](images/e1-step-5-heartbeat.png)

When you like your pattern, save it with `Save as Cairo Code file` in the playground's menu, so you can use it again in later projects.

**Test it:** Upload your pattern and show it to someone. Can they guess what your robot is saying?

## Not working?

- **The pattern is too fast to see:** use delays of at least `100` milliseconds.
- **Both lights stay on:** every light you turn on needs its own `Off` block later in the program.
