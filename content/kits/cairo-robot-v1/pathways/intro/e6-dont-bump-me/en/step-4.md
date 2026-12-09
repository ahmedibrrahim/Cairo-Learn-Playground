---
title: "Put it together"
image: e6-step-4-blocks.png
guess:
  prompt: "Before you upload: the robot meets a box. What will it do?"
  options:
    - "Push the box"
    - "Stop, beep, back up and turn"
    - "Stop and stay there forever"
---

Now use your new block.

1. In your `if` block, take out the two `Stop Motor` blocks from the **if** part.
2. Drag your `turn away` block from `Functions` into the **if** part instead.
3. Keep both motors `Forward` in the **else** part.

![if distance < 15: turn away; else: both motors forward; Delay 100](images/e6-step-4-blocks.png)

Look how short and clear your program is: "if something is close, turn away; else, drive forward". Anyone can read it.

4. Upload and put the robot in a space with a few boxes.

**Test it:** The robot drives, beeps, backs up and turns every time it comes close to something.

## Not working?

- **It turns away all the time, even with nothing in front:** check the plotter. The sensor may be seeing the floor; tilt it up a little.
- **It gets stuck in a corner:** that's normal sometimes! Try a longer back-up time in your `turn away` block.
