---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/entra-device-code-phishing/
title: "Phishing z kodem urządzenia podrzucił 468 obcych urządzeń do 305 organizacji z Microsoft 365"
dek: "3 grudnia 2026 roku firma Huntress podała, że przez cały listopad napastnicy za pomocą phishingu z kodem urządzenia rejestrowali obce urządzenia z Windows w Microsoft Entra ID: 468 urządzeń na 326 kontach w 305 organizacjach, z dostępem, który przetrwa zmianę hasła."
type: phishing
status: report          # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-03        # when it became public
published: 2026-12-07   # when this breakdown was published
who: "326 kont użytkowników w 305 organizacjach korzystających z Microsoft 365 i Microsoft Entra ID, według zliczeń firmy Huntress. Organizacji ani ich branż nie podano."
sector: "Różne branże (organizacje korzystające z Microsoft 365)"
entry: "Phishing z kodem urządzenia: przynęta udająca umowę o zachowaniu poufności chronioną przez Adobe skłaniała ofiary do wpisania kodu napastnika na prawdziwej stronie logowania Microsoft, co dawało napastnikowi tokeny do ich konta."
impact: "468 obcych urządzeń z Windows zarejestrowanych na 326 kontach. Każde dostało Primary Refresh Token, który działa także po zmianie hasła, a napastnicy logowali się do Entra ID, Microsoft Office, OneDrive, SharePoint i Exchange."
timeline:
  - date: 2026-11
    text: "Przez cały listopad, głównie w dni robocze, napastnicy wysyłają użytkownikom Microsoft 365 phishing z kodami urządzeń i rejestrują na ich kontach obce urządzenia z Windows."
  - date: 2026-11
    text: "W same dni robocze pierwszych dwóch tygodni listopada zarejestrowano 276 obcych urządzeń w 168 organizacjach, według danych Huntress."
  - date: 2026-11
    text: "Jedna nazwa urządzenia, MH-51FB898341CEA47A, pojawia się w 24 organizacjach w ciągu 10 dni."
  - date: 2026-12-03
    text: "Huntress publikuje raport: 468 urządzeń, 326 kont, 305 organizacji, a także adresy IP napastników, z których ostatni wciąż jest aktywny."
attack:
  - tactic: "Dostęp początkowy"
    id: T1566.002
    name: "Phishing: Spearphishing Link"
    text: "Przynętą w postaci fałszywej umowy o zachowaniu poufności, rzekomo chronionej przez Adobe, skłaniali ofiary do wpisania kodu urządzenia napastnika na prawdziwej stronie logowania Microsoft."
  - tactic: "Dostęp do poświadczeń"
    id: T1528
    name: "Steal Application Access Token"
    text: "Gdy ofiara kończyła logowanie, dostawali tokeny dostępu i odświeżania dla aplikacji Microsoft Authentication Broker."
  - tactic: "Utrzymanie dostępu"
    id: T1098.005
    name: "Account Manipulation: Device Registration"
    text: "Rejestrowali na kontach ofiar obce urządzenia z Windows, często o nazwie „MH-” plus 16 znaków, by zdobyć Primary Refresh Token, który przetrwa zmianę hasła."
  - tactic: "Ruch boczny"
    id: T1550.001
    name: "Use Alternate Authentication Material: Application Access Token"
    text: "Wykorzystywali skradzione tokeny skryptem w Pythonie z innych adresów IP i dostawali się dzięki nim do OneDrive, SharePoint i Exchange."
detect:
  - "W logach logowania Entra, interaktywnych i nieinteraktywnych, szukaj logowań kodem urządzenia, zwłaszcza takich, po których user agent zmienia się na programowy, na przykład `python-requests` albo `node`. Dalej idź za identyfikatorem sesji."
  - "W logach audytu Entra szukaj rejestracji urządzeń o nazwie `MH-` plus 16 znaków szesnastkowych albo zgłaszających kompilację Windows `10.0.19041.928`, `10.0.19045.2006`, `10.0.19045.0` lub `10.0.26100` bez identyfikatorów sprzętowych."
  - "W Microsoft Defender XDR reaguj na alerty „User session compromised by device code phishing” i „Suspicious Entra device join or registration”."
  - "Przeszukaj logi logowania pod kątem adresów IP opublikowanych przez Huntress: `181.214.147.42`, `92.62.251.249`, `37.252.11.196`, `146.103.38.149` i `193.109.193.166`. Według Huntress napastnicy je zmieniają."
check:
  - "Po znalezieniu obcego urządzenia najpierw usuń je w Entra ID, potem unieważnij sesje użytkownika, a dopiero na końcu zmień hasło. Sama zmiana hasła nie odcina dostępu."
  - "Mając Entra ID P1 lub wyższą licencję, zablokuj logowanie kodem urządzenia przez Conditional Access wszędzie tam, gdzie nikt go nie potrzebuje."
  - "Ogranicz, kto może rejestrować lub dołączać urządzenia, ile urządzeń może dodać każdy użytkownik, i wymagaj uwierzytelniania wieloskładnikowego przy rejestracji."
  - "Dla każdego przejętego konta sprawdź zarejestrowane urządzenia, metody uwierzytelniania wieloskładnikowego i reguły skrzynki pocztowej i usuń wszystko, czego nie rozpoznajesz."
  - "Mów użytkownikom, by wpisywali kod urządzenia tylko wtedy, gdy logowanie rozpoczęli sami albo wiedzą, że zrobił to zaufany współpracownik."
unknown:
  - "Kto za tym stoi. Huntress nie łączy kampanii z żadną znaną grupą. W lutym 2025 roku Microsoft opisał podobny łańcuch od phishingu z kodem urządzenia do Primary Refresh Token u grupy, którą nazywa Storm-2372, ale Huntress twierdzi, że podobieństwa nie wystarczają, by je powiązać."
  - "Które organizacje i branże ucierpiały i co napastnicy wynieśli z OneDrive, SharePoint i Exchange."
  - "Jak rozsyłano przynęty i jak daleko kampania sięga poza to, co widziała Huntress."
jobs: [soc-analyst, iam-engineer, incident-responder, detection-engineer, threat-hunter]
topics: [phishing-analysis, identity-attacks, mfa-conditional-access, m365-security, token-security, device-identity]
sources:
  - name: "Huntress: M365 Device Code Phishing Campaign Leads to Hundreds of Rogue Entra ID Registrations"
    url: "https://www.huntress.com/blog/device-code-phishing-m365-registrations"
  - name: "BleepingComputer: Device code phishing campaign plants rogue devices in 305 Entra tenants"
    url: "https://www.bleepingcomputer.com/news/security/device-code-phishing-campaign-plants-rogue-devices-in-305-entra-tenants/"
  - name: "CSO Online: Microsoft 365 attackers are bypassing password resets by registering their own rogue devices"
    url: "https://www.csoonline.com/article/4256610/microsoft-365-attackers-are-bypassing-password-resets-by-registering-their-own-rogue-devices.html"
  - name: "Help Net Security: Hackers plant rogue devices in Microsoft Entra ID across 305 organizations"
    url: "https://www.helpnetsecurity.com/2026/12/04/microsoft-entra-id-device-code-phishing/"
---

Logowanie kodem urządzenia to funkcja Microsoft dla urządzeń, na których trudno wpisać hasło, takich jak telewizory smart i drukarki: urządzenie pokazuje krótki kod, a ty wpisujesz go na stronie Microsoft na telefonie lub komputerze. W phishingu z kodem urządzenia takie logowanie rozpoczyna napastnik, a kod wpisuje ofiara. Widzi prawdziwą stronę Microsoft i sama zatwierdza prośbę o uwierzytelnianie wieloskładnikowe, więc nie ma fałszywej strony, którą dałoby się zauważyć.

3 grudnia 2026 roku firma Huntress opisała kampanię, która przez cały listopad korzystała z tej sztuczki, z przynętą udającą umowę o zachowaniu poufności chronioną przez Adobe. Gdy ofiara się logowała, napastnik dostawał tokeny dla aplikacji Microsoft Authentication Broker, wykorzystywał je skryptem w Pythonie z innego adresu IP i rejestrował na koncie nowe urządzenie z Windows. Huntress naliczyła 468 takich urządzeń na 326 kontach w 305 organizacjach. Wiele z nich nazywało się „MH-” plus 16 znaków i zgłaszało tę samą kompilację Windows 10, domyślną wartość publicznego narzędzia ROADtools. Logowania szły przez rezydencjalne proxy, a żaden adres IP nie obsłużył więcej niż dwóch ofiar.

Zarejestrowane urządzenie dostaje Primary Refresh Token, czyli długotrwały klucz do logowania. Microsoft unieważnia go przy zmianie hasła tylko wtedy, gdy uzyskano go za pomocą hasła, więc token z wyłudzonej sesji działa także po resecie. Spełnia nawet reguły Conditional Access wymagające zarejestrowanego urządzenia. Dzięki niemu napastnicy dostawali się do OneDrive, SharePoint i Exchange.

Microsoft Defender wykrył atak u 25 z 47 ofiar w organizacjach, w których Huntress widziała dane z Defendera, i automatycznie zastosował wobec tych kont środki ograniczające atak. Huntress nie łączy kampanii z żadną znaną grupą. Radzi najpierw usuwać obce urządzenie, a dopiero potem cokolwiek resetować, i blokować logowanie kodem urządzenia wszędzie, gdzie nie jest potrzebne.
