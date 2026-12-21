---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/deutz-serdia-update-hijack/
title: "DEUTZ SerDia: zaufane narzędzie aktualizacji wgrywa do warsztatów złodzieja haseł"
dek: "W grudniu 2026 roku napastnicy przejęli usługę aktualizacji programu do diagnostyki silników i dotarli do ponad 1000 komputerów w setkach organizacji."
type: supply-chain
status: report          # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-14        # when it became public
published: 2026-12-21   # when this breakdown was published
who: "Użytkownicy SerDia, programu, który szuka usterek w silnikach DEUTZ: dystrybutorzy, dealerzy, warsztaty, producenci maszyn i ich operatorzy."
sector: "Maszyny przemysłowe: budownictwo, rolnictwo, transport i energetyka"
entry: "Napastnicy włamali się do hostingu, na którym działa kanał aktualizacji SerDia; dla DEUTZ prowadzi go zewnętrzna firma. Narzędzie aktualizacji samo wgrało potem ich pliki na komputery użytkowników. Microsoft nie znalazł śladów włamania na stronę samej firmy DEUTZ."
impact: "Pliki trafiły na ponad 1000 komputerów w setkach organizacji. Skrypty szukają zapisanych haseł, ciasteczek przeglądarki, ustawień VPN, kluczy SSH i kluczy do chmury. Microsoft nie zdołał potwierdzić, że jakieś dane wysłano."
timeline:
  - date: 2026-12-02
    text: "Około 19:00 UTC narzędzie aktualizacji SerDia zaczyna zapisywać na komputerach użytkowników pierwsze skrypty napastników."
  - date: 2026-12-03
    text: "Od około 01:00 UTC pliki rozchodzą się masowo. Między 01:34 a 03:17 UTC napastnicy wypuszczają siedem wersji skryptu zbierającego dane."
  - date: 2026-12-03
    text: "Firmy Field Effect i Blackpoint znajdują złośliwe oprogramowanie u swoich klientów. DEUTZ doprowadza do wyłączenia jego źródła, a SerDia działa dalej, ale bez aktualizacji."
  - date: 2026-12-07
    text: "Blackpoint publikuje analizę i nadaje złośliwemu oprogramowaniu nazwę ZZStealer. DEUTZ potwierdza, że do incydentu doszło u jednego z jego dostawców usług, i podaje ślady do szukania."
  - date: 2026-12-14
    text: "Microsoft publikuje raport: ponad 1000 urządzeń w setkach organizacji i oznaki użycia frameworku AI do włamań."
attack:
  - tactic: "Dostęp początkowy"
    id: T1195.002
    name: "Supply Chain Compromise: Compromise Software Supply Chain"
    text: "Przejęli usługę, z której SerDia pobiera aktualizacje, więc ich pliki dostarczyło prawdziwe narzędzie."
  - tactic: "Wykonanie"
    id: T1059.005
    name: "Command and Scripting Interpreter: Visual Basic"
    text: "Uruchamiali pliki VBScript, które zbierały dane z komputera."
  - tactic: "Wykonanie"
    id: T1059.001
    name: "Command and Scripting Interpreter: PowerShell"
    text: "Uruchamiali ukryty skrypt PowerShell z wyłączoną kontrolą skryptów."
  - tactic: "Utrzymanie dostępu"
    id: T1547.001
    name: "Boot or Logon Autostart Execution: Registry Run Keys / Startup Folder"
    text: "Kładli pliki w folderze Autostart wszystkich użytkowników, by Windows otworzył je przy następnym logowaniu."
  - tactic: "Ukrywanie się"
    id: T1218.011
    name: "System Binary Proxy Execution: Rundll32"
    text: "Uruchamiali złośliwą bibliotekę DLL przez rundll32.exe, zwykły element Windows."
  - tactic: "Dostęp do poświadczeń"
    id: T1555.003
    name: "Credentials from Password Stores: Credentials from Web Browsers"
    text: "Polowali na hasła i ciasteczka zapisane w przeglądarkach oraz klucze, które je odszyfrowują."
  - tactic: "Dostęp do poświadczeń"
    id: T1552.001
    name: "Unsecured Credentials: Credentials In Files"
    text: "Szukali ustawień AWS, Git, Kubernetes i npm, kluczy SSH oraz zapisanych połączeń VPN i zdalnego dostępu."
  - tactic: "Zbieranie danych"
    id: T1074.001
    name: "Data Staged: Local Data Staging"
    text: "Składali wszystko w jednym folderze, C:\\ProgramData\\zz9911probe, gotowe do wysłania."
detect:
  - "Szukaj folderu `C:\\ProgramData\\zz9911probe` i każdego pliku z `zz9911` w nazwie."
  - "Sprawdź dwa miejsca, z których Windows uruchamia pliki: folder Autostart wszystkich użytkowników i folder skryptów startowych zasad grupy, `GroupPolicy\\Machine\\Scripts\\Startup` w `C:\\Windows\\SysWOW64`."
  - "W logach serwera proxy szukaj żądań POST do `deutz-diagnose[.]de/zz9911b/c.php`. To znak, że komputer próbował wysłać dane."
  - "Ustaw alert, gdy narzędzie aktualizacji jakiegoś programu zapisuje skrypty w folderze Autostart albo uruchamia `wscript.exe` lub PowerShell."
check:
  - "Zablokuj narzędzie aktualizacji SerDia, także na udziałach sieciowych z instalatorami, dopóki DEUTZ nie wyda sprawdzonej wersji."
  - "Sprawdź każdy komputer, na który trafiły pliki, nawet jeśli nic się chyba nie uruchomiło. Skrypty czekają na następne logowanie."
  - "Postaw zainfekowane komputery od nowa. Aktualizacja ani ponowna instalacja SerDia nie usuwa złośliwego oprogramowania."
  - "Z czystego komputera zmień wszystkie hasła i klucze, które były na zainfekowanym, i zakończ wszystkie otwarte sesje. Zacznij od kont administratorów, VPN i chmury."
  - "Przejrzyj logowania do chmury, repozytoriów kodu i systemów zdalnego dostępu od 2 grudnia."
  - "Na przyszłość: spisz narzędzia aktualizacji na specjalistycznych komputerach. Ogranicz tam skrypty przez AppLocker lub App Control i nie zapisuj haseł w przeglądarce."
unknown:
  - "Kto to zrobił. Nie wskazano żadnej grupy."
  - "Czy skradzione dane dotarły do napastników. Microsoft widział kod do wysyłania, ale samego wysłania nie potwierdził."
  - "Jaką część pracy wykonała AI. Microsoft podejrzewa framework oparty na ARTEX, ale mówi, że te poszlaki niczego nie dowodzą."
  - "Jakie organizacje i kraje ucierpiały."
  - "Co dokładnie zmieniono w usłudze aktualizacji i czy narzędzie sprawdza podpisy."
jobs: [malware-analyst, detection-engineer, incident-responder, threat-hunter, endpoint-security-engineer, third-party-risk-analyst]
topics: [supply-chain-attacks, software-supply-chain, script-malware, credential-exposure, application-control, ai-enabled-threats]
sources:
  - name: "Microsoft: Agentic offensive framework used in software supply chain attack affecting hundreds"
    url: "https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/"
  - name: "Cloud Security Alliance: DEUTZ SerDia Updater Hijack: Suspected AI-Paced Attack on an Industrial Supply Chain"
    url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-deutz-serdia-agentic-supply-chain-20261218/"
  - name: "HOL: DEUTZ SerDia update channel breached, over 1,000 devices infected"
    url: "https://hol.org/blog/deutz-serdia-updater-supply-chain"
  - name: "Security Affairs: AI-Assisted Supply Chain Attack Hits Hundreds of Organizations Through DEUTZ Software"
    url: "https://securityaffairs.com/205569/ai/ai-assisted-supply-chain-attack-hits-hundreds-of-organizations-through-deutz-software.html"
---

Silniki DEUTZ napędzają koparki, ciągniki, wózki widłowe i agregaty. Gdy któryś się zepsuje, mechanik podłącza laptop z SerDia, programem diagnostycznym DEUTZ. Jak większość programów, SerDia ma narzędzie aktualizacji, które samo pobiera nowe pliki. 2 grudnia 2026 roku zaczęło pobierać coś innego.

Napastnicy włamali się do hostingu z aktualizacjami, który prowadzi zewnętrzna firma. Prawdziwe narzędzie aktualizacji skopiowało potem ich skrypty na ponad 1000 komputerów w setkach organizacji. Pliki czekały w folderze Autostart. Przy następnym logowaniu przeszukiwały komputer: hasła i ciasteczka w przeglądarkach, ustawienia VPN, klucze SSH, klucze do chmury, dane poczty. Microsoft podkreśla, że to lista tego, co skrypty mogły zabrać, a nie dowód, że to zabrały.

Uderza tempo. W nocy 3 grudnia napastnicy wypuścili siedem wersji tego samego skryptu w 1 godzinę i 43 minuty. Microsoft mówi, że takie tempo pasuje do frameworku AI, który sam pisze, testuje i przepisuje kod. Był też inny trop. Liczba 9911 oznaczała folder, skrypty i adres serwera, a ARTEX numeruje swoje zadania tak samo. Microsoft podejrzewa krewnego ARTEX, ale nie ma pewności i mówi, że same takie wzorce niczego nie dowodzą.

Dwie firmy, które znalazły złośliwe oprogramowanie, zrobiły to pierwszego dnia, i tego samego dnia DEUTZ doprowadził do wyłączenia źródła. Ale lekcja dotyczy nie tylko silników. Narzędzie aktualizacji ma zaufanie, którego nikt już nie sprawdza, a tu zależało od dostawcy dostawcy. Zapytaj producentów swoich programów, kto prowadzi ich aktualizacje i czy każdy plik jest podpisany.
