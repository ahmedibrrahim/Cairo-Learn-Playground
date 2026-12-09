---
title: Connect your robot
---

Now let your computer meet your robot.

1. Check that **Cairo Code Agent** is running.
2. Plug your robot into the computer with the USB cable.
3. Open the Cairo Coding Playground with the button below.
4. If the browser asks to let the site connect to apps or devices on your computer, choose `Allow`.

![The playground with the board and the port selected](images/setup-playground-connected.png)

**Test it:** The playground shows `Cairo Robot Kit` and a port. Your robot and your computer are friends now!

## Not working?

- **The playground can't find the app:** open Cairo Code Agent, then reload the playground page.
- **You clicked Block instead of Allow:** click the icon at the start of the address bar, open `Site settings`, and set `Local network access` (or `Apps on device`) to `Allow`. Then reload the page.
- **No board or port appears:** click `List Boards` and choose `Cairo Robot Kit (ESP32-S3)`, then click `List COM Port`.
- **Still no port:** some USB cables only charge and can't send programs. Use the cable that came with your kit, and try another USB socket on the computer.
- **You are using Safari:** Safari can't talk to the app. Open this page in Chrome or Edge.
