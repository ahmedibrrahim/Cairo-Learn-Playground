---
title: "احفظ المسافة في متغيّر"
image: e5-step-3-blocks.png
---

سيفحص الروبوت المسافة عدة مرات في البرنامج نفسه. بدلًا من أن يقيس من جديد في كل مرة، يقيس مرة واحدة ويتذكّر الرقم في متغيّر.

1. افتح `Variables` ثم `numbers`، وأنشئ متغيّرًا اسمه `distance`.
2. في أعلى برنامجك، أضف `set distance to` ومعه بلوك `Ultrasonic: Port 2 Distance in cm`.
3. أضف `Serial Print Line` وداخله المتغيّر `distance`، وأبقِ `Delay` `200`.

![set distance to Ultrasonic Port 2 cm، ثم Serial Print Line distance، ثم Delay 200](images/e5-step-3-blocks.png)

**جرّب:** يعرض الرسم البياني المسافة كما في الخطوة 1، لكنها الآن تأتي من المتغيّر `distance`.

## لا يعمل؟

- **بلوك `set distance to` غير موجود:** أنشئ المتغيّر `distance` أولًا.
