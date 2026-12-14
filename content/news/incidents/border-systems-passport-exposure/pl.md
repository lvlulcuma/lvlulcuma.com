---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/border-systems-passport-exposure/
title: "„Tryb boga” na granicy: systemy imigracyjne sześciu krajów zostawiły otwarte miliony danych paszportowych i wizowych"
dek: "10 grudnia 2026 roku badacz Eaton Zveare pokazał na Black Hat Europe, jak luki w systemach imigracyjnych Nigerii, Etiopii, Fidżi, Sri Lanki, Zambii i Ghany pozwalały mu bez konta czytać dane paszportowe i wizowe, a czasem decydować o wizach. Luki są już naprawione, ale znalazł ślady intruzów, którzy byli tam wcześniej."
type: breach
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-10        # when it became public
published: 2026-12-14   # when this breakdown was published
who: "Osoby, których dane paszportowe, wizowe i imigracyjne są w systemach Nigerii, Etiopii, Fidżi, Sri Lanki, Zambii i Ghany, wśród nich szefowie państw, członkowie rodzin królewskich i prezesi firm, a także rządy i wykonawcy prowadzący te systemy."
sector: "Administracja publiczna (imigracja i kontrola graniczna)"
entry: "Luki w kodzie publicznych stron logowania: sprawdzanie, kto może co oglądać, odbywało się w przeglądarce odwiedzającego, a nie na serwerze, więc konto nie było potrzebne. Niezależnie od tego w Nigerii nieznany sprawca skłonił asystenta AI systemu granicznego do wydania danych e-wiz."
impact: "W Nigerii około 2,47 mln krajowych i 830 000 zagranicznych wniosków paszportowych, około 5 mln danych pasażerów lotów i lista obserwacyjna z 1278 osobami; w Etiopii około 1,3 mln wniosków o e-wizę; w Ghanie do 1,5 mln wniosków wizowych; na Fidżi około 24 000 wniosków o wizy i zezwolenia; na Sri Lance około 40 000 akt deportacji i readmisji; w Zambii dane paszportowe dało się wyszukiwać po nazwisku. Niektóre systemy pozwalały też zatwierdzać lub odrzucać wizy. Nie wiadomo, ile skopiowali inni przed naprawą."
timeline:
  - date: 2026-12-10
    text: "Zveare wygłasza na Black Hat Europe w Londynie wykład „God Mode at the Border” i publikuje raport z zamazanymi zdjęciami paszportów i wiz znanych podróżnych. Mówi, że wszystkie luki naprawiono i nie ma aktywnego zagrożenia."
  - date: 2026-12-10
    text: "Rząd Nigerii potwierdza włamanie na dużą skalę do swojej bazy danych migracyjnych, podaje AP."
  - date: 2026-12-11
    text: "Nigeryjska służba imigracyjna oświadcza, że cyberatak nastąpił w 2025 roku, w czasie aktualizacji i prac serwisowych, i że luki usunięto, a zabezpieczenia wzmocniono. Minister spraw wewnętrznych Olubunmi Tunji-Ojo mówi ARISE News: „To było włamanie”."
  - date: 2026-12-11
    text: "Rząd Wielkiej Brytanii mówi, że pilnie bada możliwy wyciek danych obywateli brytyjskich z międzynarodowych baz danych, a Sri Lanka sprawdza, czy dane zostały naruszone."
  - date: 2026-12-11
    text: "Urząd ds. Cyberbezpieczeństwa Ghany podaje, że luki dotyczyły dawnego systemu wizowego Ghany, który już zastąpiono."
detect:
  - "W logach serwera WWW i API szukaj żądań do danych lub paneli administracyjnych bez ważnej sesji albo z sesji, do której żądane rekordy nie należą."
  - "Przejrzyj logi rozmów asystentów AI wbudowanych w systemy wewnętrzne pod kątem żądań masowo wyciągających rekordy. Tak wyszło na jaw wcześniejsze nadużycie w Nigerii."
  - "Obserwuj zmiany logotypów, stron i ustawień w panelach administracyjnych, których nikt z twojego zespołu nie wprowadzał. Zmienione logo urzędu było śladem wcześniejszego intruza na Sri Lance."
check:
  - "Sprawdzaj uprawnienia na serwerze przy każdym żądaniu i każdym rekordzie. Nigdy nie polegaj na stronie w przeglądarce, żeby ukryć dane lub zablokować przycisk: to, co tam działa, każdy może zmienić."
  - "Nie wystawiaj stron logowania do zaplecza i paneli administracyjnych do otwartego internetu; trzymaj je za VPN lub listą dozwolonych adresów."
  - "Ogranicz wbudowanego asystenta AI do tego, co może widzieć zalogowany użytkownik, i loguj, co zwraca."
  - "Daj badaczom działający sposób zgłaszania luk. Zveare mówi, że często nie mógł dotrzeć do oficjalnych krajowych CERT-ów i szukał innych kontaktów."
  - "Podróżni, którzy składali wnioski online w jednym z tych krajów: uważajcie na wiadomości, które przytaczają wasze dane paszportowe lub plany podróży."
unknown:
  - "Czy ktoś skopiował dane przed naprawą i ile. Zveare ostrzega, że zagraniczne wywiady niemal na pewno znalazły te same luki."
  - "Kto nadużył asystenta AI w Nigerii i kto zmienił logo w systemie Sri Lanki."
  - "Co odsłonił atak na nigeryjski system graniczny w 2025 roku. Służba imigracyjna nie podała, których danych dotyczył."
  - "Czy poszkodowani podróżni zostaną powiadomieni. Nigeryjska służba imigracyjna i ministerstwo nie potwierdziły formalnych powiadomień."
  - "Co ustalą dochodzenia w Wielkiej Brytanii i na Sri Lance i jak zareagują Etiopia, Fidżi i Zambia."
jobs: [appsec-engineer, penetration-tester, bug-bounty-hunter, vulnerability-researcher, data-protection-officer]
topics: [authorization-design, access-control-in-code, api-security, vulnerability-disclosure, prompt-injection-defense, data-breach-response]
sources:
  - name: "The Record: Vulnerabilities in six countries’ immigration systems allow broad access to passports"
    url: "https://therecord.media/passport-systems-breached-hacked-researcher-eaton-zveare"
  - name: "ClickOnDetroit (AP): Nigeria confirms data breach after passports of royals and world leaders appear to be posted online"
    url: "https://www.clickondetroit.com/news/world/2026/12/11/nigeria-confirms-data-breach-after-passports-of-royals-and-world-leaders-appear-to-be-posted-online/"
  - name: "Innovation Village: Nigeria Immigration Service confirms 2025 cyberattack on border control systems"
    url: "https://innovation-village.com/nigeria-immigration-service-confirms-2025-cyberattack-on-border-control-systems/"
  - name: "Al Jazeera: Harry, Meghan, Altman: What we know about the global passport data exposure"
    url: "https://www.aljazeera.com/news/2026/12/12/harry-meghan-altman-what-we-know-about-the-global-passport-data-exposure"
  - name: "Gizmodo: From Bill Gates to Sam Altman, World’s Elite Had Passports Exposed Via ‘God Mode’ Access in Immigration Systems"
    url: "https://gizmodo.com/from-bill-gates-to-sam-altman-worlds-elite-had-passports-exposed-via-god-mode-access-in-immigration-systems-2000851869"
  - name: "The Next Web: Flaws in six countries’ immigration systems exposed millions of passports"
    url: "https://thenextweb.com/news/flaws-in-six-countries-immigration-systems-exposed-millions-of-passports"
  - name: "IBTimes UK: Border Security Flaws in Six Countries Exposed Passport Data of Sam Altman, Bill Gates and Prince Harry"
    url: "https://www.ibtimes.co.uk/immigration-system-security-flaws-expose-millions-records-1838012"
  - name: "Security Magazine: Passports, Visa Applications of World Leaders, Prominent Figures Exposed"
    url: "https://www.securitymagazine.com/articles/102788-passports-visa-applications-of-world-leaders-prominent-figures-exposed"
---

Systemy imigracyjne to miejsce, gdzie ludzie składają wnioski o paszporty i wizy i gdzie straż graniczna sprawdza, kto przyjeżdża. 10 grudnia 2026 roku na konferencji Black Hat Europe w Londynie amerykański badacz Eaton Zveare pokazał, jak systemy sześciu krajów, Nigerii, Etiopii, Fidżi, Sri Lanki, Zambii i Ghany, wpuszczały go do środka bez konta. Luki tkwiły w kodzie publicznych stron logowania, a nie na serwerach: o tym, co odwiedzający może zobaczyć, decydowała strona w jego własnej przeglądarce, a tę każdy może zmienić.

To, do czego mógł dotrzeć, zależało od kraju. W Nigerii były to około 2,47 mln krajowych i 830 000 zagranicznych wniosków paszportowych, około 5 mln danych pasażerów lotów, lista obserwacyjna z 1278 osobami i panele administracyjne; w Etiopii około 1,3 mln wniosków o e-wizę, z możliwością zatwierdzania lub odrzucania wiz i zmiany okresu ich ważności; w Ghanie do 1,5 mln wniosków wizowych; na Fidżi około 24 000 wniosków o wizy i zezwolenia; na Sri Lance około 40 000 akt deportacji i readmisji, część z odciskami palców, jak podaje jego raport. Żeby pokazać, że ryzyko jest realne, opublikował zamazane zdjęcia paszportów i wiz znanych podróżnych, m.in. księcia Harry'ego i Meghan, Borisa Johnsona, Tony'ego Blaira, Emmanuela Macrona, Narendry Modiego, Billa Gatesa i Sama Altmana. OpenAI podaje, że Altman wymienił już paszport, z którym w 2023 roku pojechał do Nigerii.

Luki zgłaszał od końca 2025 roku. Naprawy trwały od dwóch dni na Sri Lance do około ośmiu miesięcy na Fidżi, a do oficjalnych krajowych CERT-ów często nie mógł dotrzeć, więc kontaktował się z wykonawcami i innymi osobami. Wszystkie sześć systemów jest już naprawionych lub wyłączonych, mówi. Luki znalazł ręcznie i ostrzega, że dzisiejsze modele AI mogłyby znaleźć takie same w niecały dzień.

Inni byli tam wcześniej. W Nigerii logi rozmów pokazały, że nieznany sprawca zmanipulował asystenta AI systemu granicznego, by wydał dane e-wiz; na Sri Lance wcześniejszy intruz zmienił logo urzędu na platformie readmisji. Nigeryjska służba imigracyjna podała, że cyberatak dotknął jej systemu kontroli granicznej w 2025 roku w czasie aktualizacji i prac serwisowych, a minister spraw wewnętrznych powiedział: „To było włamanie. Nie zaprzeczam”. Ghana mówi, że luki były w systemie wizowym, który już zastąpiła. Wielka Brytania pilnie bada możliwy wyciek danych obywateli brytyjskich, a Sri Lanka też prowadzi dochodzenie. „Nie ma mowy, żeby zagraniczne wywiady też tego nie odkryły” — powiedział Zveare magazynowi WIRED.
