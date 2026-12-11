---
title: "Test: one rule at a time"
image: d2-step-4-testing.png
---

A pet with three rules has many things that can go wrong. Test like an engineer: one rule at a time.

1. **Test rule 1 only:** bring your hand close and away, five times. Does the pet react every time?
2. **Test rule 2 only:** cover and uncover the light sensor, with no hand near the front.
3. **Test the "otherwise" part:** leave the pet alone in normal light. Is it doing what you planned?
4. **Test them together:** cover the light sensor *and* bring your hand close. Which rule wins? Is that what you wanted?
5. When something goes wrong, open "Not working?" below for ideas, and fix it. When it works, press "I did it!".

**Test it:** All three rules work, and you know which rule wins when two happen at once.

## Hint

Test in the room where your pet will live. Light changes from room to room, so re-check your light number there, like Khalto Mona's fanoos in E4.

## Hint

Does the pet "panic" and switch between two behaviours very fast? Give each behaviour a short `Delay` inside its My Block, so it finishes before checking again.

## Not working?

- **The pet backs away and bumps into something behind it:** the ultrasonic sensor only looks forward. Keep backing-up moves short.
- **The servo tail jitters:** the delays between angles are too short. Use at least `150`.
