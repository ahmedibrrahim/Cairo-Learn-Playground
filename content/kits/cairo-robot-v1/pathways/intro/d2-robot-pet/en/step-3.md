---
title: "Code: two sensors, your rules"
image: d2-step-3-blocks.png
---

Turn your rules into a program, one piece at a time.

1. Create two number variables: `light` and `distance`.
2. At the top of the program: `set light to` the `LDR: Port 3 Read as Percentage` block, and `set distance to` the `Ultrasonic: Port 2 Distance in cm` block.
3. Make one **My Block** for each behaviour, with a name that sounds like your pet: for example `wag happily`, `hide`, `sleep` and `wander`.
4. Add an `if` block with one `else if` and one `else`. Put your rules in it, most important first, and call one My Block in each part.
5. Add `Delay` `100` at the bottom.

![set light, set distance; if distance < 10: wag happily; else if light < 30: sleep; else: wander](images/d2-step-3-blocks.png)

**Test it:** Upload and try each rule: bring your hand close, cover the light sensor, then leave the pet alone. Does it do the right thing each time?

## Hint

Not sure about your numbers? Add `Serial Print Line` for `light` and `distance`, and watch them in the plotter, as in E4 and E5.

## Hint

A rule that needs **two** things at once, like "dark *and* someone close", uses the `and` block from `Logic`: put `light < 30` on one side and `distance < 15` on the other.

## Hint

A tail wag is a short `repeat` with the servo: `60`, `Delay` `150`, `120`, `Delay` `150`, then back to `90`.

## Not working?

- **The pet always does the same thing:** check the order of your rules. The robot does the **first** rule that is true and skips the rest.
- **Nothing happens when you cover the light sensor:** your light number may be too low for this room. Watch the plotter and choose again.
