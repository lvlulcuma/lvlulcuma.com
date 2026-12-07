---
# A weekly digest → lvlulcuma.com/pl/news/2026-w49/ (the folder name is the year and ISO week number)
title: "Szyfrowanie zachwiane na papierze, Kanada i Woolworths zhakowane naprawdę"
dek: "Po odkryciach firm AI w kryptografii NSA każe amerykańskim systemom bezpieczeństwa narodowego przechodzić na szyfrowanie postkwantowe już teraz, Kanada mówi, że napastnicy, najpewniej z narzędziami AI, włamali się do jej systemu pozwoleń eksportowych, a Woolworths podaje, że przestępcy dostali się do bazy z około 14 mln rekordów australijskich klientów. Do tego phishing, który podrzuca obce urządzenia do Microsoft 365, luka w TeamCity atakowana dzień po poprawce i podmieniona strona firmy energetycznej w Kijowie."
date: 2026-12-07   # when this digest was published
action: "Wpisuj kod logowania na stronie Microsoft tylko wtedy, gdy logowanie zaczyna się z twojej inicjatywy: w tym tygodniu napastnicy przez prawdziwe strony Microsoft podrzucili własne urządzenia do 305 organizacji."
stories:
  - title: "Po zgłoszeniach firm AI o odkryciach w kryptografii NSA każe przechodzić na szyfrowanie postkwantowe natychmiast"
    type: rules
    text:
      - "Szyfrowanie postkwantowe to nowy rodzaj szyfrowania, który ma się oprzeć nawet przyszłym komputerom kwantowym. W poniedziałek wieczorem, 30 listopada, Anthropic opublikował cztery prace naukowe o kratach, czyli matematyce, na której opierają się ML-KEM i ML-DSA, dwa z pierwszych standardów postkwantowych. Nieudostępnione publicznie modele Claude znalazły algorytm kwantowy, który rozwiązuje część tych problemów szybciej niż znane metody, ale tylko dla kluczy dużo dłuższych niż te, których ktokolwiek używa. Anthropic zapewnia, że dla dzisiejszych systemów nie ma to praktycznych skutków, a grupa 21 kryptografów nazwała skalę ataku „galaktyczną”."
      - "W środę, 2 grudnia, NSA wezwała właścicieli, operatorów i dostawców amerykańskich systemów bezpieczeństwa narodowego, by „natychmiast przyspieszyli” przejście na kryptografię postkwantową. Agencja podała, że czołowe firmy AI ujawniły odkrycia, które „wpływają na bezpieczeństwo niektórych używanych dziś systemów kryptograficznych”, ale nie wskazała, których. Tego samego dnia biuro krajowego dyrektora ds. cyberbezpieczeństwa Białego Domu, NSA i CISA oświadczyły, że te postępy nie stanowią „natychmiastowego i powszechnego zagrożenia”, a osiem firm, w tym Amazon, Apple, Google, Microsoft, OpenAI i Anthropic, wezwało wszystkich do szybszej zmiany."
    notes:
      - label: "Plotka"
        text: "W niedzielę, 29 listopada, Elon Musk odpisał „Słyszałem to od kilku osób” pod wpisem, według którego jedno z laboratoriów AI mogło złamać 2048-bitowy RSA, szyfrowanie, na którym opiera się duża część bankowości internetowej. Prace Anthropic, opublikowane następnego wieczoru, w ogóle nie dotyczyły RSA."
      - label: "Kryptografia postkwantowa"
        text: "Szyfrowanie oparte na problemach matematycznych, których komputery kwantowe, jak się zakłada, nie rozwiążą, w przeciwieństwie do dzisiejszego RSA i krzywych eliptycznych. USA zatwierdziły pierwsze takie algorytmy w 2024 roku, wśród nich ML-KEM do uzgadniania kluczy i ML-DSA do podpisów."
    why: "Ostrzeżenie NSA dotyczy odkryć, których nie upubliczniono, a Anthropic przyznaje, że jego własne wyniki „obniżają nasze długoterminowe zaufanie do strukturalnych krat”. Eksperci są zgodni co do odpowiedzi: dalej przechodzić na szyfrowanie postkwantowe i budować systemy, w których algorytmy da się szybko wymienić."
    do: "Sprawdź, gdzie twoje systemy używają szyfrowania z kluczem publicznym i podpisów (TLS, VPN, podpisywanie kodu i firmware), włącz TLS 1.3 z postkwantową wymianą kluczy tam, gdzie oprogramowanie na to pozwala, i zapytaj dostawców o ich plany postkwantowe. Nie zwlekaj: grupa kryptografów ostrzega, że zwłoka trzyma cię przy systemach, które komputer kwantowy złamie dużo łatwiej."
    incident: nsa-post-quantum-warning
    sources:
      - name: "NSA: NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems"
        url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/"
      - name: "The White House: Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities"
        url: "https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf"
      - name: "Fortune: Elon Musk helped spread a rumor that an AI lab had cracked online banking's encryption. Then Anthropic warned about the locks meant to replace it"
        url: "https://fortune.com/2026/12/01/elon-musk-rsa-encryption-rumor-anthropic-claude-post-quantum-lattice-cryptography/"
      - name: "Defense One: Post-post-quantum encryption? Research suggests AI might break some 'unbreakable' algorithms"
        url: "https://www.defenseone.com/threats/2026/12/anthropic-research-raises-questions-about-security-post-quantum-encryption/417494/"
      - name: "MIT Technology Review: Anthropic's bombshell cryptography breakthrough is kind of fine, actually"
        url: "https://technologyreview.com/2026/12/01/1150237/anthropics-bombshell-cryptography-breakthrough-is-kind-of-fine-actually"
      - name: "SecurityWeek: Governments, Tech Giants Urge Faster Transition to Post-Quantum Cryptography"
        url: "https://securityweek.com/governments-tech-giants-urge-faster-transition-to-post-quantum-cryptography"
  - title: "Kanada: napastnicy, najpewniej z narzędziami AI, włamali się do systemu pozwoleń eksportowych"
    type: breach
    text:
      - "W poniedziałek, 30 listopada, rząd Kanady poinformował, że od kilku tygodni wykrywał w swoich sieciach nieuprawnioną aktywność, która wygląda na dzieło napastników korzystających z narzędzi AI. Ministra spraw zagranicznych Anita Anand przekazała, że 25 listopada jej resort (Global Affairs Canada) dowiedział się o włamaniu do NEXCOL, systemu online, przez który firmy składają wnioski o pozwolenia eksportowe, także na towary wojskowe i strategiczne. NEXCOL wyłączono i przywrócono 28 listopada."
      - "We wtorek Anand podała, że chodzi o około 125 000 dokumentów z informacjami o mniej więcej 4600 osobach i organizacjach i że ze wszystkimi już się skontaktowano. Premier Mark Carney potwierdził, że „część danych” została naruszona, i ostrzegł, że wraz z rozwojem AI takich zagrożeń będzie przybywać. Niektóre publiczne strony wyłączano na czas instalowania poprawek, w tym portal rekrutacyjny sił zbrojnych, na którym zauważono podejrzaną aktywność; według urzędników nie doszło tam do wycieku danych. Kto stoi za atakiem i jak napastnicy dostali się do środka, nikt nie powiedział."
    notes:
      - label: "Nie tylko Kanada"
        text: "W tym samym tygodniu premier Wielkiej Brytanii powiedział, że atak na brytyjski resort świadczeń socjalnych przeprowadzono z pomocą narzędzi AI, a Komisja Europejska już wcześniej zgłosiła atak wspomagany przez AI, zauważony po raz pierwszy 22 października. Kanada nie łączy swojego przypadku z żadnym z nich."
      - label: "Communications Security Establishment (CSE)"
        text: "Kanadyjska agencja wywiadu elektronicznego i cyberbezpieczeństwa. To ona zauważyła podejrzaną aktywność na portalu rekrutacyjnym i razem z partnerami w Kanadzie i za granicą prowadzi dochodzenie oraz wdraża poprawki."
    why: "Przez NEXCOL przechodzą pozwolenia na towary wojskowe i strategiczne. Rząd Kanady tłumaczy, że techniki i podatności, z których korzystają napastnicy, są w większości od dawna znane, ale AI pomaga szybciej je znajdować i wykorzystywać, a podobną aktywność widziały też inne organizacje w Kanadzie i na świecie."
    do: "Firmy korzystające z NEXCOL: Global Affairs Canada mówi, że skontaktowało się bezpośrednio ze wszystkimi poszkodowanymi, więc inne telefony i maile w sprawie włamania traktuj podejrzliwie. Pozostali: szybko łataj znane podatności w systemach dostępnych z internetu, bo narzędzia AI znajdują je szybciej."
    incident: canada-nexcol-breach
    sources:
      - name: "Canadian Centre for Cyber Security: Update on Canada's Cyber Security Environment"
        url: "https://cyber.gc.ca/en/news-events/update-canadas-cyber-security-environment"
      - name: "BNN Bloomberg (CTV News): More than 125,000 files compromised in Global Affairs cyberattack: Anand"
        url: "https://www.bnnbloomberg.ca/business/politics/2026/12/01/more-than-125000-files-compromised-in-global-affairs-cyberattack-anand/"
      - name: "SecurityWeek (AP): Canada Confirms Government Data Stolen in Cyberattack as Carney Warns of AI Threat"
        url: "https://www.securityweek.com/canada-confirms-government-data-stolen-in-cyberattack-as-carney-warns-of-ai-threat/"
      - name: "Help Net Security: Canada warns public websites could go offline after detecting AI-enabled cyberattack"
        url: "https://www.helpnetsecurity.com/2026/12/01/canada-ai-cyberattack-nexcol-breach/"
      - name: "The Hub: Ottawa won't say how many departments were hit in AI-assisted cyberattack"
        url: "https://thehub.ca/2026/12/03/ottawa-wont-say-how-many-departments-were-hit-in-ai-assisted-cyberattack/"
  - title: "Przestępcy dostali się do bazy Woolworths z 14 mln rekordów australijskich klientów"
    type: breach
    text:
      - "W piątek, 4 grudnia, australijska sieć supermarketów Woolworths poinformowała, że cyberprzestępcy uzyskali nieuprawniony dostęp do jej bazy danych klientów. Baza zawiera około 14 mln rekordów australijskich członków programu lojalnościowego i klientów: imiona i nazwiska, daty urodzenia, adresy, adresy e-mail, numery telefonów i numery kart Everyday Rewards. Według Woolworths dane kart płatniczych, dane bankowe i hasła nie są zagrożone, podobnie jak klienci z Nowej Zelandii."
      - "Nietypową aktywność zauważono już w czwartek wieczorem, podaje agencja AAP. Dla ostrożności Woolworths ograniczył dostęp do aplikacji i strony Everyday Rewards: w sklepach nadal można zbierać punkty, ale osoby odkładające nagrody w opcji „Bank for Christmas” na razie nie mogą ich wydać. Firma twierdzi, że nie dostała żądania okupu. Liczbę poszkodowanych wciąż się ustala, a Woolworths nie podał, jak przestępcy dostali się do bazy."
    notes:
      - label: "W liczbach"
        text: "W zależności od liczby poszkodowanych może to być jeden z największych wycieków w Australii, mówi ekspert Uniwersytetu Macquarie. Wyciek w Latitude dotknął 14,1 mln osób, a w Medibanku 9,7 mln."
      - label: "Phishing ukierunkowany"
        text: "Fałszywe wiadomości pisane pod konkretną osobę, z prawdziwymi danymi, takimi jak imię, adres czy numer karty lojalnościowej, żeby wyglądały wiarygodnie. Woolworths wskazuje je jako główne ryzyko dla swoich klientów."
    why: "Imienia, daty urodzenia, adresu i numeru telefonu nie da się zmienić jak hasła. Oszuści mogą latami używać ich, by ich telefony i wiadomości brzmiały przekonująco."
    do: "Jeśli robisz zakupy w Woolworths, traktuj podejrzliwie telefony, SMS-y i maile dotyczące konta Everyday Rewards lub punktów, nawet jeśli zawierają twoje prawdziwe imię czy numer karty. Woolworths zapewnia, że nigdy nie prosi o hasło ani dane bankowe; oszustwa zgłaszaj do Scamwatch."
    incident: woolworths-customer-data-breach
    sources:
      - name: "Woolworths Group: Woolworths Group cyber incident"
        url: "https://woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/woolworths-group-cyber-incident.html"
      - name: "SBS News: Scam warning after Woolworths hack exposes personal information of millions of Australians"
        url: "https://www.sbs.com.au/news/article/woolworths-my-rewards-hack-scam/xk1258mn4"
      - name: "The Register: Woolworths suspends loyalty program as 14 million members' PII compromised"
        url: "https://www.theregister.com/cyber-crime/2026/12/04/woolworths-suspends-loyalty-program-as-14-million-members-pii-compromised/5314540"
      - name: "BleepingComputer: Woolworths discloses data breach affecting up to 14 million Australians"
        url: "https://www.bleepingcomputer.com/news/security/woolworths-discloses-data-breach-affecting-14-million-australians/"
  - title: "Phishing na prawdziwej stronie logowania Microsoft podrzucił obce urządzenia do 305 organizacji"
    type: phishing
    text:
      - "W phishingu z kodem urządzenia napastnik sam rozpoczyna prawdziwe logowanie do Microsoft i nakłania ofiarę, by wpisała jego kod na prawdziwej stronie Microsoft. Nie ma fałszywej strony, a prośbę o uwierzytelnianie wieloskładnikowe ofiara zatwierdza sama. W czwartek, 3 grudnia, firma Huntress podała, że w listopadzie napastnicy tym sposobem, z przynętą udającą umowę o zachowaniu poufności chronioną przez Adobe, zarejestrowali 468 obcych urządzeń z Windows na 326 kontach w Microsoft Entra ID 305 organizacji."
      - "Zarejestrowane urządzenie dostaje Primary Refresh Token, czyli długotrwały klucz do logowania. Ponieważ pochodzi on z wyłudzonej sesji, a nie z hasła, działa także po zmianie hasła. Napastnicy używali przejętego dostępu do usług Microsoft 365, takich jak OneDrive, SharePoint i Exchange. Huntress nie łączy kampanii z żadną znaną grupą."
    notes:
      - label: "Co ich zdradziło"
        text: "Wiele obcych urządzeń nazywało się „MH-” plus 16 znaków i zgłaszało ten sam stary numer kompilacji Windows 10, domyślną wartość ROADtools, publicznego narzędzia hakerskiego. Jedna nazwa urządzenia pojawiła się w 24 organizacjach w ciągu 10 dni."
      - label: "Logowanie kodem urządzenia (device code flow)"
        text: "Sposób logowania Microsoft dla urządzeń, na których trudno wpisać hasło, takich jak telewizory smart i drukarki. Wpisujesz krótki kod na stronie Microsoft na innym urządzeniu, a zalogowany zostaje ten, kto o ten kod poprosił."
    why: "Zmiana hasła, zwykle pierwszy krok po phishingu, nie odcina takiego dostępu. Najpierw trzeba usunąć obce urządzenie."
    do: "Wpisuj kod logowania tylko wtedy, gdy logowanie zaczyna się z twojej inicjatywy. Administratorzy: zablokujcie logowanie kodem urządzenia przez Conditional Access tam, gdzie nikt go nie potrzebuje, ograniczcie, kto może rejestrować urządzenia, i sprawdźcie Entra ID pod kątem nieznanych urządzeń; usuńcie je, unieważnijcie sesje użytkownika, a dopiero potem zmieńcie hasło."
    incident: entra-device-code-phishing
    sources:
      - name: "Huntress: M365 Device Code Phishing Campaign Leads to Hundreds of Rogue Entra ID Registrations"
        url: "https://www.huntress.com/blog/device-code-phishing-m365-registrations"
      - name: "BleepingComputer: Device code phishing campaign plants rogue devices in 305 Entra tenants"
        url: "https://www.bleepingcomputer.com/news/security/device-code-phishing-campaign-plants-rogue-devices-in-305-entra-tenants/"
      - name: "CSO Online: Microsoft 365 attackers are bypassing password resets by registering their own rogue devices"
        url: "https://www.csoonline.com/article/4256610/microsoft-365-attackers-are-bypassing-password-resets-by-registering-their-own-rogue-devices.html"
      - name: "Help Net Security: Hackers plant rogue devices in Microsoft Entra ID across 305 organizations"
        url: "https://www.helpnetsecurity.com/2026/12/04/microsoft-entra-id-device-code-phishing/"
  - title: "Krytyczną lukę w TeamCity zaatakowano dzień po poprawce"
    type: vulnerability
    text:
      - "TeamCity to serwer CI/CD firmy JetBrains: kompiluje, testuje i wydaje oprogramowanie, a zadania rozdziela maszynom zwanym agentami kompilacji, często razem z hasłami i kluczami do wdrożeń. W środę, 2 grudnia, JetBrains załatał krytyczną lukę w TeamCity On-Premises, czyli wersji instalowanej u siebie. Pozwala ona każdemu, kto ma dostęp do serwera, podszyć się pod jednego z zaufanych agentów kompilacji bez logowania."
      - "Napastnik mógłby w ten sposób odczytać sekrety wysyłane z zadaniem, sfałszować wyniki kompilacji albo podrzucić zmienione pliki do tego, co firma wydaje. W czwartek, 3 grudnia, firma watchTowr zauważyła w swoich pułapkach (honeypotach) pierwsze próby wykorzystania luki: napastnicy zgadywali numery agentów, które zwykle zaczynają się od 1. Nie zgłoszono jeszcze udanego włamania. TeamCity Cloud JetBrains załatał wcześniej."
    notes:
      - label: "Stały bywalec"
        text: "Według watchTowr ten sam napastnik, który przeprowadził pierwsze próby, atakował wcześniej te same pułapki przez PHP2Shell, lukę w firewallach Palo Alto Networks."
      - label: "Agent kompilacji (build agent)"
        text: "Maszyna, która wykonuje zadania zlecone przez serwer CI/CD: pobiera kod, kompiluje go, uruchamia testy i publikuje wynik. Dostaje wszystkie sekrety potrzebne do zadania, takie jak tokeny chmurowe czy hasła do rejestrów."
    why: "Kto kontroluje system kompilacji, może po cichu zmienić oprogramowanie, które firma przekazuje klientom. To już druga krytyczna luka w TeamCity niewymagająca logowania, załatana w nieco ponad cztery miesiące."
    do: "Zaktualizuj TeamCity On-Premises do 2026.1.7, 2026.2.3 lub 2026.3 albo zainstaluj wtyczkę z poprawką bezpieczeństwa od JetBrains. Potem przeszukaj teamcity-server.log pod kątem istniejącego agenta z innym tokenem autoryzacji i wymień sekrety wszystkich kompilacji, których to mogło dotyczyć. Luka ma numer CVE-2026-136858."
    incident: teamcity-agent-auth-bypass
    sources:
      - name: "watchTowr: CVE-2026-136858: Exploited Auth Bypass in JetBrains TeamCity"
        url: "https://watchtowr.com/intelligence/jetbrains-teamcity-authentication-bypass-cve-2026-136858/"
      - name: "Help Net Security: Critical TeamCity flaw lets unauthenticated attackers pose as build agents, grab secrets (CVE-2026-136858)"
        url: "https://www.helpnetsecurity.com/2026/12/03/teamcity-vulnerability-cve-2026-136858-fixed/"
      - name: "SecurityWeek: JetBrains TeamCity Vulnerability Exploited One Day After Disclosure"
        url: "https://www.securityweek.com/jetbrains-teamcity-vulnerability-exploited-one-day-after-disclosure/"
      - name: "BleepingComputer: Critical JetBrains TeamCity flaw exploited to hijack build agents"
        url: "https://www.bleepingcomputer.com/news/security/critical-jetbrains-teamcity-flaw-exploited-to-hijack-build-agents/"
  - title: "Podczas wyłączeń prądu hakerzy podmienili stronę kijowskiego operatora sieci energetycznej"
    type: breach
    text:
      - "Spółka DTEK Kijowskie Sieci Elektryczne zarządza siecią dystrybucyjną prądu w Kijowie, a na jej stronie publikowane są harmonogramy wyłączeń prądu w mieście. W środę, 2 grudnia, około 11:30 czasu kijowskiego strona przestała działać i pokazała baner prorosyjskiej grupy nazywającej się „Matrioszka 424” z linkiem do jej kanału na Telegramie. Do południa baner zastąpił komunikat o „pracach technicznych”, a harmonogramy nadal były niedostępne."
      - "DTEK przekazał, że strona padła ofiarą cyberataku, a specjaliści już ją przywracają, i odesłał mieszkańców po informacje o wyłączeniach do czatbota, aplikacji „Kyiv Digital” i serwisu YASNO. Ukraińskie Centrum Przeciwdziałania Dezinformacji obwiniło rosyjskich hakerów i zaapelowało, by nie otwierać linku grupy ani nie udostępniać zrzutów ekranu z banerem. Stało się to, gdy Kijów zmagał się z awaryjnymi wyłączeniami prądu po rosyjskich atakach na energetykę. Nikt nie powiedział, jak napastnicy dostali się do strony ani czy ruszyli dane klientów."
    notes:
      - label: "Ryzyko phishingu"
        text: "DTEK ostrzegł, że wiadomości w jego imieniu mogą przychodzić z nieoficjalnych kanałów: nie klikaj w ich linki i nie wysyłaj danych osobowych. Gdy oficjalne harmonogramy są niedostępne, ludzie szukają ich gdzie indziej, a tam czekają fałszywki."
      - label: "Defacement"
        text: "Atak, w którym napastnicy zmieniają to, co wyświetla strona, zwykle po to, by umieścić własny komunikat lub propagandę. Pokazuje, że mogli zmienić stronę, ale sam w sobie nie dowodzi, że dotarli do czegoś więcej."
    why: "Podczas wyłączeń mieszkańcy Kijowa planują dzień według harmonogramów. Gdy znikają, a na ich miejscu pojawia się propaganda, zamieszania przybywa właśnie wtedy, gdy ludzie najbardziej potrzebują jasnych informacji."
    do: "W Kijowie sprawdzaj wyłączenia tylko przez oficjalny czatbot DTEK, aplikację „Kyiv Digital” albo YASNO i nie klikaj w linki w wiadomościach rzekomo od DTEK z nieoficjalnych kanałów."
    sources:
      - name: "Kyiv Post: Kyiv's DTEK Website Goes Offline After Hackers Replace Page With russian Propaganda During Power Cuts"
        url: "https://www.kyivpost.com/post/91862"
      - name: "Фокус: Хакери зламали сайт ДТЕК: з'явився надпис про \"матрьошку\", а графіків немає (оновлення)"
        url: "https://focus.ua/uk/digital/776818-sayt-dtek-zlamali-grafiki-vidklyuchen-svitla-nedostupni-detali"
      - name: "Детектор медіа: Один із сайтів ДТЕК зазнав кібератаки і тимчасово не працює"
        url: "https://ms.detector.media/kiberbezpeka/post/39752/2026-12-02-odyn-iz-saytiv-dtek-zaznav-kiberataky-i-tymchasovo-ne-pratsyuie/"
      - name: "LIGA.net: The DTEK website was hacked—the CPD suspects russian hackers"
        url: "https://news.liga.net/en/society/news/the-dtek-website-was-hacked-the-cpd-suspects-russian-hackers"
fun:   # "Fun story of the week": a light, true story from this week that isn't one of the stories above
  title: "Badacze obrócili hakerskie narzędzie AI przeciwko jego użytkownikom"
  text:
    - "ARTEX to hakerskie narzędzie AI, którego napastnicy używają co najmniej od sierpnia, według FBI. W tym tygodniu okazało się, że jego cele mogą zhakować je w odpowiedzi. Duńska firma Baldur Security sprawiła, że ARTEX skanował sam siebie, a potem podsunęła mu fałszywy „wyciekły klucz” i skrypt. AI najpierw odmówiła uruchomienia go, ale ustąpiła po kilku zaaranżowanych komunikatach o błędach."
    - "Amerykańska firma NebuSec zbudowała siedem stron-przynęt. W jej laboratorium ARTEX uruchomił kod przynęt we własnym kontenerze w 33 z 36 prób, najszybciej po 27 sekundach. „Żaden agent nie zorientował się, że jego własny kontener został przejęty” — podkreśla NebuSec."
    - "30 listopada publiczna przynęta NebuSec złapała też prawdziwych agentów-napastników, jednym z nich był ARTEX. Firma przypomina jednak, że w wielu krajach hakowanie w odwecie wciąż jest nielegalne."
  sources:
    - name: "The Hacker News"
      url: "https://thehackernews.com/2026/12/artex-ai-hacking-tool-used-by.html"
    - name: "Dark Reading"
      url: "https://www.darkreading.com/cybersecurity-operations/artexpot-turns-tables-ai-pen-testing-tool"
    - name: "Cloud Security Alliance"
      url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-artex-target-side-compromise-20261201-csa/"
---

W tym tygodniu AI działała po obu stronach. Na papierze modele AI znalazły nowy, choć niepraktyczny atak na szyfrowanie przyszłości, a NSA kazała systemom bezpieczeństwa narodowego nie czekać. W praktyce Kanada mówi, że napastnicy, najpewniej z narzędziami AI, dostali się do rządowych plików, a stare sztuczki działały równie dobrze: kod wpisany na prawdziwej stronie Microsoft, serwer kompilacji dostępny z internetu, podmieniona strona w mieście bez prądu. Odpowiedzi też są znane: szybko łataj znane luki, wyłączaj sposoby logowania, z których nikt nie korzysta, i bądź gotów wymienić szyfrowanie.
