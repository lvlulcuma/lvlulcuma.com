---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/1password-github-breach/
title: "Włamanie do 1Password przez GitHuba: skopiowany kod i dane klientów, ale nie sejfy"
dek: "25 listopada 2026 roku 1Password podała, że napastnik przez służbowe konto pracownika w GitHubie skopiował kod źródłowy, wgrał złośliwy kod do usług na serwerach i skopiował dane kont części klientów, a zawartość sejfów nigdy nie była dla niego dostępna."
type: accounts
status: confirmed       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-11-25        # when it became public
published: 2026-11-30   # when this breakdown was published
who: "1Password, menedżer haseł, i część jego klientów. Firma nie podaje, ilu, ani czy chodzi o konta indywidualne, rodzinne czy firmowe."
sector: "Oprogramowanie i bezpieczeństwo (menedżery haseł)"
entry: "Służbowe konto pracownika w GitHubie. 1Password podaje, że unieważniła skradziony token, ale nie wyjaśnia, jak napastnik uzyskał dostęp."
impact: "Skopiowany kod źródłowy z prywatnych repozytoriów; złośliwy kod wgrany do usług na serwerach; skopiowane dane kont części klientów (imiona i nazwiska, adresy e-mail do logowania, identyfikatory kont i użytkowników, daty utworzenia konta i ostatniego logowania, klucze publiczne, parametry SRP, niektóre tokeny zaproszeń i odzyskiwania konta); dostęp do systemu CI/CD. Zawartość sejfów, hasła do kont i Secret Key nie ucierpiały."
timeline:
  - date: 2026-11-19
    text: "1Password zaczyna badać sygnały, że napastnik dostał się do służbowego konta pracownika w GitHubie."
  - date: 2026-11-25
    text: "1Password publikuje, co się stało: skopiowany kod źródłowy, złośliwy kod wgrany do usług na serwerach, skopiowane dane kont części klientów, a zawartość sejfów nigdy niedostępna."
  - date: 2026-11-25
    text: "1Password podaje, że wyłączyła konto w GitHubie, unieważniła skradziony token, usunęła dostęp utworzony przez napastnika, wymieniła lub unieważniła wewnętrzne dane uwierzytelniające, które mogły wyciec, i przywróciła czyste wersje zaatakowanej usługi. Analizę przyczyn źródłowych zapowiada na najbliższe tygodnie."
  - date: 2026-11-26
    text: "O włamaniu piszą SecurityWeek, Help Net Security i The Hacker News. 1Password nadal nie podaje, ilu klientów to dotyczy."
attack:
  - tactic: "Dostęp początkowy"
    id: T1078
    name: "Valid Accounts"
    text: "Dostał się do służbowego konta pracownika w GitHubie."
  - tactic: "Ruch boczny"
    id: T1550.001
    name: "Use Alternate Authentication Material: Application Access Token"
    text: "Korzystał ze skradzionego tokenu, który 1Password unieważniła, odcinając napastnika."
  - tactic: "Zbieranie danych"
    id: T1213.003
    name: "Data from Information Repositories: Code Repositories"
    text: "Skopiował kod źródłowy z prywatnych repozytoriów 1Password."
detect:
  - "W logu audytowym swojej platformy z kodem wypatruj konta pracownika, które nagle klonuje wiele prywatnych repozytoriów, tworzy tokeny, klucze lub aplikacje albo loguje się z nowego miejsca."
  - "Ustaw alerty na kod, który trafia do gałęzi produkcyjnych lub potoków wdrożeniowych z pominięciem zwykłego przeglądu, zwłaszcza z kont, które zwykle niczego nie wdrażają."
  - "Użytkownicy 1Password: spodziewajcie się phishingu ze wzmiankami o zaproszeniach, odzyskiwaniu konta albo o tym incydencie. 1Password zapewnia, że nigdy nie prosi o hasło do konta ani Secret Key i że wpisuje się je tylko w jej aplikacji albo na jej stronie."
check:
  - "Traktuj CI/CD jak jeden z najbardziej wrażliwych systemów: ogranicz, kto może zmieniać potoki, utrzymuj jego sekrety krótkotrwałe i wymieniaj je po każdym podejrzeniu dostępu, tak jak zrobiła 1Password."
  - "Sprawdź, które tokeny mogą czytać twoje prywatne repozytoria. Wybieraj tokeny krótkotrwałe i ograniczone do tego, czego potrzebuje dane zadanie."
  - "Niech jednorazowe kody chroniące zaproszenia i odzyskiwanie konta będą trudne do odgadnięcia: 1Password wydłużyła swoje kody z sześciu cyfr do dziesięciu liter i cyfr."
  - "Jeśli twój zespół korzysta z 1Password, nic nie trzeba aktualizować, ale uprzedź pracowników o ryzyku phishingu i poproś, żeby podejrzane wiadomości zgłaszali na support@1password.com."
unknown:
  - "Jak napastnik dostał się do konta pracownika w GitHubie i jak wykradziono token."
  - "Dane ilu klientów skopiowano i do jakich rodzajów kont należą."
  - "Kiedy zaczęło się włamanie i kiedy napastnika odcięto. W poście 1Password jest tylko dzień rozpoczęcia dochodzenia."
  - "Kto za tym stoi. Żadna grupa się nie przyznała."
  - "Co dokładnie robił złośliwy kod wgrany do usług na serwerach. Analizę przyczyn źródłowych 1Password zapowiada na najbliższe tygodnie."
jobs: [incident-responder, devsecops-engineer, appsec-engineer, threat-hunter, iam-engineer]
topics: [ci-cd-security, token-security, secrets-management, software-supply-chain, phishing-analysis]
sources:
  - name: "1Password: Update on a security incident involving 1Password's backend systems"
    url: "https://1password.com/blog/update-on-nov-2026-security-incident"
  - name: "SecurityWeek: 1Password Breach Exposes Customer Data, Internal Source Code"
    url: "https://www.securityweek.com/1password-breach-exposes-customer-data-internal-source-code/"
  - name: "Help Net Security: 1Password breached through hijacked employee GitHub account, customer names and emails stolen"
    url: "https://www.helpnetsecurity.com/2026/11/26/1password-breach-github-customer-records/"
  - name: "The Hacker News: 1Password Hacked, Customer Data and Source Code Stolen in GitHub Account Breach"
    url: "https://thehackernews.com/2026/11/1password-hacked-customer-data-and.html"
---

1Password to menedżer haseł: przechowuje hasła i inne sekrety w zaszyfrowanych sejfach. 25 listopada 2026 roku firma podała, że 19 listopada zaczęła badać sygnały, że napastnik dostał się do służbowego konta pracownika w GitHubie, gdzie trzyma swój kod.

Według 1Password napastnik użył tego konta, żeby dotrzeć do kodu źródłowego i wgrać złośliwy kod do usług na serwerach. Ten kod pobrał dane administracyjne o klientach. Napastnik skopiował dane kont części klientów: imiona i nazwiska oraz adresy e-mail, którymi się logują, identyfikatory kont i użytkowników, daty utworzenia konta i ostatniego logowania, klucze publiczne, parametry protokołu logowania SRP i niektóre niepoufne metadane. U niewielkiej liczby osób, które właśnie zapraszano, dodawano albo które odzyskiwały konto, w danych były też tokeny z takich e-maili. Token działa tylko razem z logowaniem przez SSO albo sześciocyfrowym kodem, a 1Password osobno powiadomiła tych użytkowników. Napastnik skopiował też kod źródłowy z prywatnych repozytoriów i dotarł do systemu CI/CD, który buduje i wypuszcza oprogramowanie 1Password.

1Password zapewnia, że zawartość sejfów, klucze, które je chronią, i klucze odzyskiwania nigdy nie były dla napastnika dostępne, a aplikacje i rozszerzenia przeglądarek nie ucierpiały. Firma nie przechowuje haseł do kont ani Secret Key, a parametry SRP według niej nie pozwalają wejść na konto, więc użytkownicy nie muszą niczego zmieniać. Wyłączyła konto w GitHubie, unieważniła skradziony token, wymieniła wewnętrzne dane uwierzytelniające, przywróciła czyste wersje zaatakowanej usługi, dodała nowe reguły wykrywania i wydłużyła kody zaproszeń i odzyskiwania z sześciu cyfr do dziesięciu liter i cyfr. Niezależni eksperci sprawdzają, jak to zrobiła.

Czego 1Password jeszcze nie powiedziała: jak przejęto konto w GitHubie, ilu klientów to dotyczy i kto za tym stoi. Główne ryzyko dla użytkowników to teraz phishing: napastnik wie, kto korzysta z 1Password i z jakim adresem e-mail.
