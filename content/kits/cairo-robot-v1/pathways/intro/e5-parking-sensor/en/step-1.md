---
title: "Measure the distance"
image: e5-step-1-blocks.png
guess:
  prompt: "Before you test: you move a book closer to the sensor. What will happen to the number?"
  options:
    - "It gets bigger"
    - "It gets smaller"
    - "It stays the same"
---

The **ultrasonic sensor** sends out a sound that is too high for people to hear. The sound bounces off things and comes back, like an echo. The sensor times how long the echo takes and works out the distance. Bats find their way the same way!

1. Unplug the USB cable. Plug the ultrasonic module into **Port 2**, then plug the USB cable back in.
2. Drag a `Serial Print Line` block from `Serial Communication` into the workspace.
3. Open `Cairo Robot Kit V1`, then `Ultrasonic Sensor`. Put an `Ultrasonic: Port 2 Distance in cm` block inside the `Serial Print Line` block.
4. Add `Delay` `200` underneath, upload, and open the serial monitor in `Plotter` view. Try the **Gauges** view too.

![Serial Print Line with Ultrasonic Port 2 Distance in cm, Delay 200](images/e5-step-1-blocks.png)

**Test it:** Hold a book in front of the sensor and move it closer and further away. Check with a ruler: when the book is 20 cm away, does the robot say about 20?

## Not working?

- **The number jumps around:** point the sensor at a flat, hard surface like a book, not at soft things like a pillow.
- **It shows a very big number:** nothing is in front of it, or the object is too far away.
