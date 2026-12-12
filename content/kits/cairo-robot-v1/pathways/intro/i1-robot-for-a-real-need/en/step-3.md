---
title: "Prototype: one rule at a time"
image: i1-step-3-code.png
---

There are no block pictures in this mission: you already know every block you need. The secret is to build **one rule at a time**.

1. Start a new program. Make a variable for each sensor you use, like `light` or `distance`, and set it at the top of the program.
2. Use `Serial Print Line` and the plotter to see the real numbers **in the place where your robot will work**. Choose your numbers from them.
3. Make the My Block for your **first** rule only, and an `if` that calls it. Upload and test.
4. When it works, click `Save as Cairo Code file`, so you can always go back to a working version.
5. Add the next rule with `else if`, then the next. Test and save after each one.
6. Finish with `else`: what does the robot do when nothing is happening?

**Test it:** Each rule works 3 times in a row on its own, and all the rules work together. Then answer "Does it work?" below.

## Hint

Need a reminder? Variables: [Wave Hello, step 4](/learn/cairo-robot-v1/intro/e3-wave-hello/step-4). The plotter: [Night Light, step 2](/learn/cairo-robot-v1/intro/e4-night-light/step-2). `if`, `else if` and `else`: [Parking Sensor, step 4](/learn/cairo-robot-v1/intro/e5-parking-sensor/step-4). My Blocks: [Don't Bump Me!, step 3](/learn/cairo-robot-v1/intro/e6-dont-bump-me/step-3).

## Hint

A rule that needs two things at once, like "dark **and** someone close", uses the `and` block from `Logic`, as in your Robot Pet.

## Hint

Can't make something work with the blocks you know? Change your plan, not your person's need. There is usually a simpler way to help.

## Not working?

- **Nothing happens at all:** did the upload finish? Is the robot switched on and connected? Try `Verify Code` first.
- **One module does nothing:** check it is plugged into the port on your port map, and that the block uses the same port.
- **A rule never runs:** print its variable with `Serial Print Line`. Is the number really above or below your number? Is `<` or `>` the right way round?
- **The wrong rule runs:** the robot does the first rule that is true and skips the rest. Put the most important rule first.
- **It worked before, now it doesn't:** use `Load Cairo Code file` to open your last saved version, and add the new rule again, slowly.
- **Everything happens too fast to see:** add a short `Delay` inside each My Block.
