---
# How this site is secured → lvlulcuma.com/ua/colophon/
# Keep every sentence true. The header list is filled in from public/_headers automatically.
updated: 2026-12-21
intro: "Сайт фахівця з безпеки має проходити ті самі перевірки, які він сам провів би для клієнта. Нижче — засоби захисту, які тут працюють, і ви можете перевірити їх самостійно."
key:   # the big fact at the top of the box beside the page
  label: "Сторонні скрипти"
  value: "0"
---

## Хостинг

Статичний HTML, зібраний в Astro і розміщений на Cloudflare. Немає серверного коду, бази даних, входу чи адмінпанелі, які можна атакувати. Кожна сторінка працює без JavaScript: кілька невеликих скриптів (як-от термінал на головній) — це власні файли сайту, вони лише додають інтерактивні елементи й нічого нікуди не надсилають.

## Приватність

Без cookies, аналітики та запитів до сторонніх сервісів. Шрифти розміщено на власному сервері, тож браузер звертається лише до цього домену. Відео завантажуються з media.lvlulcuma.com, власного сховища сайту, і лише тоді, коли ви їх запускаєте.

## Заголовки відповіді

Кожна сторінка надсилається з цими заголовками. Content-Security-Policy дозволяє сторінці виконувати лише файли скриптів із цього домену: жодного коду, вписаного просто в сторінку, і нічого з інших сайтів. Trusted Types (`require-trusted-types-for`) ідуть ще далі: скрипт не може передати звичайний текст функціям браузера, які перетворюють його на HTML або код (`innerHTML`, `eval` тощо), а саме там виникає міжсайтовий скриптинг на основі DOM. Збирання завершується помилкою, якщо сторінка чи скрипт порушує будь-що з цього.

<!-- response-headers -->

## DNS і пошта

Зону підписано DNSSEC. Записи CAA обмежують, які центри сертифікації можуть видавати сертифікати для домену. SPF і DMARC вказують поштовим серверам відхиляти листи, що видають себе за цей домен.

## Перевірте самі

- [securityheaders.com](https://securityheaders.com/?q=lvlulcuma.com&followRedirects=on)
- [MDN HTTP Observatory](https://developer.mozilla.org/en-US/observatory/analyze?host=lvlulcuma.com)
- [internet.nl](https://internet.nl/site/lvlulcuma.com/)
- [DNSViz (DNSSEC)](https://dnsviz.net/d/lvlulcuma.com/dnssec/)
