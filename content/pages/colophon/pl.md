---
# How this site is secured → lvlulcuma.com/pl/colophon/
# Keep every sentence true. The header list is filled in from public/_headers automatically.
updated: 2026-12-21
intro: "Strona specjalisty od bezpieczeństwa powinna przejść te same testy, które sam przeprowadziłby u klienta. Poniżej opisuję zastosowane zabezpieczenia — możesz je sprawdzić samodzielnie."
key:   # the big fact at the top of the box beside the page
  label: "Zewnętrzne skrypty"
  value: "0"
---

## Hosting

Statyczny HTML zbudowany w Astro i serwowany przez Cloudflare. Nie ma kodu po stronie serwera, bazy danych, logowania ani panelu administracyjnego, które można by zaatakować. Każda strona działa bez JavaScriptu: kilka małych skryptów (na przykład terminal na stronie głównej) to własne pliki tej strony, które jedynie dodają elementy interaktywne i niczego nigdzie nie wysyłają.

## Prywatność

Bez ciasteczek, analityki i zapytań do zewnętrznych serwisów. Czcionki są hostowane lokalnie, więc przeglądarka łączy się tylko z tą domeną. Filmy wczytują się z media.lvlulcuma.com, własnego magazynu strony, i dopiero wtedy, gdy je uruchomisz.

## Nagłówki odpowiedzi

Każda strona jest wysyłana z tymi nagłówkami. Content-Security-Policy pozwala stronie uruchamiać tylko pliki skryptów z tej domeny: żadnego kodu wpisanego bezpośrednio w stronę i nic z innych miejsc. Trusted Types (`require-trusted-types-for`) idą o krok dalej: skrypt nie może przekazać zwykłego tekstu funkcjom przeglądarki, które zamieniają go na HTML lub kod (`innerHTML`, `eval` i podobne), a właśnie tam powstaje cross-site scripting oparty na DOM. Budowanie kończy się błędem, jeśli strona albo skrypt łamie którąkolwiek z tych zasad.

<!-- response-headers -->

## DNS i poczta

Strefa jest podpisana DNSSEC. Rekordy CAA ograniczają, które urzędy certyfikacji mogą wystawiać certyfikaty dla domeny. SPF i DMARC nakazują serwerom pocztowym odrzucać wiadomości podszywające się pod tę domenę.

## Sprawdź sam

- [securityheaders.com](https://securityheaders.com/?q=lvlulcuma.com&followRedirects=on)
- [MDN HTTP Observatory](https://developer.mozilla.org/en-US/observatory/analyze?host=lvlulcuma.com)
- [internet.nl](https://internet.nl/site/lvlulcuma.com/)
- [DNSViz (DNSSEC)](https://dnsviz.net/d/lvlulcuma.com/dnssec/)
