---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/ivanti-itsm-cloud-breach/
title: "Ivanti ITSM: jak klucze z helpdesku otworzyły skrzynki pocztowe klientów"
dek: "W grudniu 2026 roku napastnicy dotarli do danych logowania w chmurowym helpdesku Ivanti i szukali nimi haseł w poczcie klientów."
type: accounts
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-21        # when it became public
published: 2026-12-28   # when this breakdown was published
who: "Klienci Ivanti IT Service Management (dawniej Ivanti Neurons for ITSM) w chmurze Ivanti oraz połączone z nim środowiska chmurowe Microsoftu (tenanty). Ivanti nie podała, ilu z nich ucierpiało."
sector: "Każda organizacja, której helpdesk IT działa w chmurze Ivanti"
entry: "W przypadku samej Ivanti — na razie nie wiadomo. Firma nie podała, jak napastnicy dotarli do bazy danych logowania, które klienci udostępnili ITSM, i nie sądzi, że użyto luki zero-day. Do tenantów klientów w Microsofcie logowali się skradzionymi sekretami aplikacji, więc nie potrzebowali ani użytkownika, ani drugiego kroku logowania."
impact: "Cała chmura ITSM Ivanti jest wyłączona od 21 grudnia i nie ma daty jej powrotu. W tenantach klientów napastnicy czytali dane katalogu, dodawali własne klucze i szukali haseł w skrzynkach pocztowych. Według Ivanti o próbach poinformowały setki klientów, ale firma nie mówi, ile prób się udało."
timeline:
  - date: 2026-12-17
    text: "Ivanti zauważa pierwszą podejrzaną aktywność. Na początku dotyczy ona tylko chmury ITSM w regionie Waszyngton."
  - date: 2026-12-18
    text: "O 08:13 UTC następuje najwcześniejsze udane logowanie, jakie znalazł Microsoft. Napastnicy używają sekretu aplikacji „Ivanti Entra ID Connector” w tenancie jednego z klientów."
  - date: 2026-12-18
    text: "Od 18 do 21 grudnia napastnicy dodają własne sekrety i certyfikaty do innych aplikacji w kilku tenantach."
  - date: 2026-12-19
    text: "O 22:16 UTC zaczyna się szersza fala logowań. Idzie z 23 adresów, które wszystkie prowadzą do Hongkongu, i trwa około 7,5 godziny."
  - date: 2026-12-20
    text: "Ivanti widzi aktywność w kolejnych swoich środowiskach i postanawia wstrzymać całą usługę."
  - date: 2026-12-21
    text: "O 03:20 UTC komunikat Ivanti podaje, że wszystkie chmurowe środowiska ITSM są wstrzymane. Udostępnione dane logowania należy uznać za przejęte. Przeniesienie klientów do ośrodka zapasowego nie jest możliwe, mówi Ivanti."
  - date: 2026-12-21
    text: "Microsoft Threat Intelligence podaje, że śledzi kampanię pod nazwą Storm-3429."
  - date: 2026-12-22
    text: "Microsoft publikuje pełny raport z zapytaniami do polowania na zagrożenia i adresami IP napastników."
  - date: 2026-12-23
    text: "Firmy bezpieczeństwa Expel i Nomios opisują, co widziały u klientów. W jednym przypadku Expel naliczył 11 przeszukań skrzynek i 53 przeczytane wiadomości."
attack:
  - tactic: "Przygotowanie zasobów"
    id: T1588.007
    name: "Obtain Capabilities: Artificial Intelligence"
    text: "Microsoft ocenia, że kampanię zautomatyzował agentowy framework ofensywny, czyli narzędzie AI, które samo wykonuje kroki ataku."
  - tactic: "Dostęp początkowy"
    id: T1199
    name: "Trusted Relationship"
    text: "Weszli przez połączenia, które klienci ustawili między helpdeskiem Ivanti a swoimi tenantami Microsoftu."
  - tactic: "Dostęp początkowy"
    id: T1078.004
    name: "Valid Accounts: Cloud Accounts"
    text: "Logowali się jako aplikacje integracyjne skradzionymi sekretami, z serwerów w chmurze o ciągle zmienianych adresach."
  - tactic: "Rozpoznanie systemu"
    id: T1087.004
    name: "Account Discovery: Cloud Account"
    text: "Przez Microsoft Graph przeglądali użytkowników, grupy, role administratorów, aplikacje, a gdzie się dało, także zarządzane urządzenia."
  - tactic: "Utrzymanie dostępu"
    id: T1098.001
    name: "Account Manipulation: Additional Cloud Credentials"
    text: "Dodawali własne sekrety i certyfikaty do innych aplikacji. Część nowych sekretów była ważna do grudnia 2028 roku."
  - tactic: "Zbieranie danych"
    id: T1114.002
    name: "Email Collection: Remote Email Collection"
    text: "Szukali w skrzynkach słów takich jak „password”, „vpn” i „api key”, a potem pobierali całe wiadomości."
detect:
  - "W Entra ID przejrzyj logowania aplikacji (service principals) od 17 grudnia. Patrz osobno na udane i nieudane, razem z adresami."
  - "Logowania spoza Azure i twoich własnych sieci wymagają wyjaśnienia. Microsoft nazywa je „powodem do zbadania sprawy, a nie dowodem włamania”."
  - "Nieudane logowanie z błędem AADSTS7000215 (nieprawidłowy sekret) może oznaczać, że ktoś próbował sekretu, który już wymieniono, mówi Ivanti."
  - "W logach audytu Entra szukaj nowych sekretów lub certyfikatów aplikacji („Add service principal credentials”), których nikt z zespołu nie dodał."
  - "W logach aktywności Microsoft Graph szukaj aplikacji, która przegląda użytkowników i role, przeszukuje skrzynki albo czyta całe wiadomości."
  - "Wyeksportuj logi już teraz. Entra przechowuje logi logowań przez 7 dni w darmowym planie i 30 dni w P1 lub P2."
  - "Nie polegaj tylko na opublikowanej liście adresów IP. Microsoft ostrzega, że adresy w chmurze łatwo zmienić."
check:
  - "Wymień wszystkie dane logowania zapisane w chmurze ITSM Ivanti. Ivanti radzi zacząć od konektorów poczty i współpracy oraz systemów zarządzania dostępem."
  - "Zrób to sam. Microsoft zaznacza, że Ivanti nie może wyłączyć tych aplikacji ani zmienić ich sekretów za ciebie."
  - "Usuń sekrety i certyfikaty, których nie dodano w twoim zespole, bo inaczej napastnicy zachowają dostęp po wymianie pierwotnych kluczy."
  - "Jeśli aplikacja została nadużyta, Microsoft radzi najpierw ją wyłączyć zamiast usuwać, żeby zachować dowody."
  - "Zmień każde hasło lub klucz, który leży w poczcie przeszukanej przez napastników."
  - "Ogranicz, które skrzynki może czytać każda aplikacja, na przykład przez RBAC for Applications w Exchange."
  - "Jeśli ITSM działa na twoich własnych serwerach, Ivanti radzi na wszelki wypadek wyłączyć funkcję Anonymous User."
unknown:
  - "Jak napastnicy dostali się do bazy Ivanti i kim są."
  - "Do ilu tenantów klientów weszli i ile poczty przeczytali."
  - "Który framework AI prowadził atak. Ivanti wskazuje ARTEX, ale raport Microsoftu tego nie mówi."
  - "Czy zabrano coś poza danymi logowania i pocztą."
  - "Kiedy chmura ITSM Ivanti znowu zacznie działać."
jobs: [incident-responder, cloud-security-engineer, iam-engineer, soc-analyst, threat-hunter, third-party-risk-analyst]
topics: [third-party-incidents, workload-identity, secrets-management, cloud-iam, cloud-logs, ai-enabled-threats]
sources:
  - name: "Microsoft: Storm-3429 uses AOFs and targets Ivanti integration credentials for Microsoft Graph reconnaissance and mailbox access"
    url: "https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access/"
  - name: "CyberScoop: Ivanti takes ITSM cloud offline after automated attack using AI tools"
    url: "https://cyberscoop.com/ivanti-itsm-cloud-offline-artex-ai-attack-storm-3429/"
  - name: "CSO Online: Ivanti takes ITSM cloud service offline, urges customers to rotate credentials"
    url: "https://www.csoonline.com/article/4264675/ivanti-takes-itsm-cloud-service-offline-urges-customers-to-rotate-credentials.html"
---

Narzędzie helpdesku musi rozmawiać z wieloma systemami. Otwiera zgłoszenia, wyszukuje użytkowników, wysyła maile i sprawdza urządzenia. Dlatego klienci chmurowego ITSM Ivanti dali mu potrzebne klucze. Były to hasła, klucze API i sekrety aplikacji do Microsoft 365, systemów logowania i innych usług. Ivanti trzymała je w jednej bazie danych. W grudniu 2026 roku ktoś do niej dotarł.

Klucze działały jak hasła dla aplikacji. Z nimi napastnicy logowali się do tenantów klientów w Microsofcie jako własne aplikacje-konektory Ivanti. Nikt nie widział okna logowania i nikt nie prosił o drugi krok. Potem Microsoft Graph, czyli interfejs, przez który programy czytają dane Microsoft 365, odpowiadał na ich pytania: kto tu pracuje, kto jest administratorem, jakie są aplikacje.

Następnie zadbali o to, żeby móc wrócić. Dodali własne sekrety i certyfikaty do innych aplikacji, więc sama wymiana skradzionych kluczy by ich nie zatrzymała. Potem poszli szukać kolejnych kluczy. Przeszukiwali skrzynki pod kątem słów takich jak „password”, „secret” i „connection string” i pobierali to, co znaleźli.

Microsoft uważa, że kroki wykonywał framework AI. Ivanti wyłączyła całą chmurę ITSM, ale nie może naprawić strony klientów za nich. Każdy klient musi sam wymienić klucze, które oddał, i sprawdzić, czy napastnicy nie zostawili własnych.
