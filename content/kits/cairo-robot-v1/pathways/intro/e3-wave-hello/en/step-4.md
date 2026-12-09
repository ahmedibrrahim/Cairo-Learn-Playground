---
title: "Count the goals with a variable"
image: e3-step-4-blocks.png
guess:
  prompt: "Before you upload: the program adds 1 goal every time it runs. How many times will the flag wave in the third round?"
  options:
    - "Once"
    - "Three times"
    - "Ten times"
---

Now the robot will count goals. Every time the program runs, Egypt scores one more goal, and the robot waves once for each goal. To remember the score, you need a **variable**: a box with a name that holds a number. The number inside can change.

1. Open `Variables`, then `numbers`, and create a new number variable called `goals`.
2. At the top of your program, add `change goals by 1`. This adds one goal each time the program runs.
3. Open `Serial Communication` and add a `Serial Print Line` block. Put the `goals` variable block inside it. This shows the score on your computer.
4. Drag your `repeat` block under it. Take out the `3` and put the `goals` variable block in its place, so the robot waves once for each goal.
5. Keep the servo `90` and `Delay` `3000` at the bottom.

![change goals by 1, Serial Print Line goals, repeat goals times: wave; servo 90, Delay 3000](images/e3-step-4-blocks.png)

6. Upload, then click the serial monitor button in the playground and choose `Text` to watch the score.

**Test it:** The monitor shows 1, 2, 3... and each time the flag waves one more time than before.

## Not working?

- **The flag always waves 3 times:** the `3` is still in the `repeat` block. Replace it with the `goals` block.
- **The monitor shows nothing:** make sure the serial monitor is on and the `Serial Print Line` block has `goals` inside it.
- **You want to start from zero again:** upload the program again. The score starts over.
