---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/hashicorp-ci-breach/
title: "HashiCorp: przejęte boty wykradły sekrety kompilacji, a potem zgasła HCP Terraform"
dek: "7 grudnia 2026 roku HashiCorp ujawniła złośliwą aktywność w swoich systemach ciągłej integracji, gdzie dwa boty na GitHubie uruchamiały zadania kompilacji wysyłające sekrety napastnikom. 9 grudnia firma wykryła nieuprawniony dostęp w HCP Terraform, swojej usłudze Terraform w chmurze, i ją zawiesiła."
type: supply-chain
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-12-07        # when it became public
published: 2026-12-14   # when this breakdown was published
who: "HashiCorp, firma IBM, i jej klienci: organizacje korzystające z HCP Terraform oraz wszyscy, którzy instalują Terraform, Vault, Packer, Consul lub inne oprogramowanie HashiCorp i własne providery Terraform od HashiCorp. Według HashiCorp włamanie do HCP Terraform nie dotyczy produktów instalowanych samodzielnie przez klientów."
sector: "Oprogramowanie (narzędzia do infrastruktury chmurowej i zarządzania sekretami)"
entry: "W systemach kompilacji: dwa boty HashiCorp na GitHubie wypychały gałęzie z zadaniami kompilacji kradnącymi sekrety, ustaliła Aikido. Nie wiadomo, jak przejęto te konta. W HCP Terraform: na razie nie wiadomo."
impact: "Sekrety z systemów kompilacji trafiły do napastników. Według Aikido są wśród nich najpewniej poświadczenia do publikowania i podpisywania wydań, tokeny do Artifactory, rejestru Terraform, GitHuba i strony dla deweloperów oraz klucze chmurowe. HashiCorp nie znalazła ani wykradzionego klucza do podpisywania, ani zmienionego wydania. HCP Terraform nie działa od 9 grudnia, a dotknęło to niewielkiej części klientów."
timeline:
  - date: 2026-12-05
    text: "Aikido: o 13:59 UTC bot hc-github-team-secure-vault-core wypycha do repozytorium Vault gałąź z zadaniem kompilacji, które wysyła osiem sekretów do zewnętrznego tunelu. Tego dnia pojawiają się kolejne gałęzie, od niego i od drugiego bota, hashibot-web."
  - date: 2026-12-05
    text: "HashiCorp wykrywa prawdopodobnie złośliwą aktywność w swoich systemach ciągłej integracji (CI)."
  - date: 2026-12-07
    text: "Aikido publikuje swoją analizę. HashiCorp publikuje biuletyn bezpieczeństwa HCSEC-2026-64, ogranicza wydawanie nowych wersji, zaczyna wymieniać naruszone poświadczenia i udostępnia wskaźniki kompromitacji."
  - date: 2026-12-08
    text: "HashiCorp mówi, że nie znalazła dowodów na naruszenie opublikowanych wydań ani na kradzież swojego klucza do podpisywania Signore1 i nie wykryła nieuprawnionego podpisywania wydań między 4 a 8 grudnia. Klientom radzi przypiąć wersje zależności Terraform i wstrzymać automatyczne aktualizacje."
  - date: 2026-12-09
    text: "HashiCorp zgłasza nieuprawniony dostęp wewnątrz HCP Terraform i zawiesza usługę. Podaje, że jej wydania na releases.hashicorp.com i w IBM Passport Advantage sprawdzono i są autentyczne."
  - date: 2026-12-11
    text: "HashiCorp podaje, że HCP Terraform pozostaje zawieszona na czas wzmacniania zabezpieczeń przed przywróceniem, a dotknęło to niewielkiej części klientów, których powiadomiono bezpośrednio."
attack:
  - tactic: "Dostęp początkowy"
    id: T1078
    name: "Valid Accounts"
    text: "Użyli dwóch własnych botów HashiCorp na GitHubie, by wypychać kod do jej repozytoriów. Nie wiadomo, jak zdobyli te konta."
  - tactic: "Wykonanie"
    id: T1677
    name: "Poisoned Pipeline Execution"
    text: "Wypchnęli do 12 repozytoriów gałęzie z workflowami GitHub Actions i plikami testowymi Go, które uruchamiały się przy pushu lub przez pull requesty i czytały sekrety dostępne dla kompilacji."
  - tactic: "Wynoszenie danych"
    id: T1567.004
    name: "Exfiltration Over Web Service: Exfiltration Over Webhook"
    text: "Wysyłali wykradzione sekrety na adresy webhook.site i do tuneli lhr.life."
detect:
  - "Sprawdź swoje logi i ruch sieciowy pod kątem wskaźników od HashiCorp: `154.192.25[.]245`, `32.197.127[.]15`, `84.75.40[.]249`, `euploading[.]com` i `app.lhr[.]life`."
  - "We własnej organizacji na GitHubie szukaj w logu audytowym botów lub kont automatyzacji, które wypychają gałęzie, otwierają pull requesty lub uruchamiają workflowy inaczej niż zwykle, zwłaszcza gałęzi, które pojawiają się i znikają w ciągu kilku minut."
  - "Ustaw alert, gdy maszyny kompilacji wysyłają dane na webhook.site lub do usług tunelujących, takich jak lhr.life: zwykłe kompilacje rzadko ich potrzebują."
  - "Klienci HCP Terraform: przejrzyjcie AWS CloudTrail, Azure Activity Log i Google Cloud Audit Logs pod kątem działań wykonanych poświadczeniami Terraform, które nie pasują do waszych uruchomień."
check:
  - "Przypnij wersje providerów Terraform w pliku `.terraform.lock.hcl` dodanym do repozytorium i pobieraj oprogramowanie oraz providery HashiCorp tylko z oficjalnych źródeł, takich jak rejestr Terraform."
  - "Wstrzymaj automatyczne aktualizacje Terraform, jego providerów i innego oprogramowania HashiCorp (Dependabot, Renovate, `terraform init -upgrade`, tagi `latest`), dopóki HashiCorp nie zakończy dochodzenia."
  - "Zanim przejdziesz na nowe wydanie HashiCorp, sprawdź, czy ma pasujący tag, listę zmian i ogłoszenie. Skoro poświadczenia do podpisywania wyciekły, sam ważny podpis nie wystarcza, mówi Aikido."
  - "Klienci HCP Terraform: spiszcie poświadczenia tam przechowywane (zmienne obszarów roboczych, zestawy zmiennych, stan, tokeny użytkowników, zespołów i agentów, podłączone repozytoria) i to, jak szybko da się wymienić każde z nich. Jeśli HashiCorp potwierdzi, że wasze sekrety wykradziono, najpierw wymieńcie poświadczenia chmurowe."
  - "Ogranicz, skąd można używać sekretów twojej kompilacji. Własny Vault HashiCorp odmawiał logowania z maszyn GitHuba, co zablokowało część tego ataku, podaje Aikido."
unknown:
  - "Jak napastnicy przejęli dwa konta botów."
  - "Jak dostali się do HCP Terraform i czy ma to związek z włamaniem do CI. HashiCorp tego nie podała."
  - "Do czyich sekretów lub stanu Terraform w HCP Terraform dotarto, poza „niewielką częścią” klientów powiadomionych bezpośrednio."
  - "Których wykradzionych poświadczeń użyto i czy wszystkie już wymieniono. HashiCorp mówi, że je wymienia."
  - "Kiedy HCP Terraform znów zadziała."
  - "Kto za tym stoi. Nie wskazano żadnej grupy."
jobs: [devsecops-engineer, cloud-security-engineer, incident-responder, appsec-engineer, threat-intelligence-analyst]
topics: [ci-cd-security, software-supply-chain, secrets-management, supply-chain-attacks, cloud-incident-response, third-party-incidents]
sources:
  - name: "HashiCorp: HCSEC-2026-64 - Security Update Regarding HashiCorp CI Systems (Updated: December 11, 2026)"
    url: "https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-11-2026/78844"
  - name: "Aikido: Stolen HashiCorp release keys put Terraform and Vault users at risk"
    url: "https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk"
  - name: "Aikido: HashiCorp suspends HCP Terraform after finding unauthorized access"
    url: "https://www.aikido.dev/blog/hcp-terraform-unauthorized-access"
  - name: "BleepingComputer: HashiCorp confirms Terraform cloud breach, suspends services"
    url: "https://www.bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services/"
  - name: "Cloud Security Alliance: Exposed Release Credentials: HashiCorp CI Bot Compromise and Signature Trust"
    url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-hashicorp-ci-bot-signing-key-theft-2026121/"
  - name: "Techzine: HashiCorp suspends cloud services following cyberattack"
    url: "https://www.techzine.eu/news/security/146488/hashicorp-suspends-cloud-services-following-cyberattack/"
---

HashiCorp, należąca do IBM, tworzy jedne z najpopularniejszych narzędzi do prowadzenia infrastruktury chmurowej. Terraform opisuje serwery, sieci i konta firmy jako kod i je tworzy; Vault przechowuje i wydaje sekrety, takie jak hasła i klucze. Systemy ciągłej integracji (CI) HashiCorp kompilują, testują i publikują to oprogramowanie, więc mają poświadczenia, którymi publikuje się i podpisuje wydania.

5 grudnia 2026 roku dwa boty HashiCorp na GitHubie zaczęły wypychać gałęzie do 12 jej repozytoriów, ustaliła firma Aikido. W gałęziach były zadania kompilacji, które uruchamiały się automatycznie i wysyłały wszystkie dostępne im sekrety na adresy webhook.site i do tuneli lhr.life. Jako autora commitów podano „Vault Automation” z adresem w domenie ibm.com, ale commity nie były podpisane, a większość gałęzi usunięto w ciągu kilku minut. Według Aikido wśród sekretów, które wyciekły, są poświadczenia do publikowania i podpisywania wydań, tokeny do Artifactory, rejestru Terraform, GitHuba i strony dla deweloperów oraz klucze chmurowe. Część prób się nie udała: własny Vault HashiCorp odmawiał logowania z maszyn GitHuba, a GitHub wstrzymał część podejrzanych uruchomień.

HashiCorp ujawniła incydent 7 grudnia i ograniczyła wydawanie nowych wersji. Dzień później podała, że nie znalazła dowodów na naruszenie opublikowanych wydań ani na kradzież swojego klucza do podpisywania Signore1 i nie wykryła nieuprawnionego podpisywania wydań między 4 a 8 grudnia. Od tego czasu sprawdziła swoje oficjalne wydania, własne providery Terraform i wtyczki Vault. Do końca dochodzenia prosi klientów, by przypinali wersje zależności Terraform, korzystali z oficjalnych źródeł i nie włączali automatycznych aktualizacji, bo wykradzionymi poświadczeniami do publikowania można by wypuścić fałszywą aktualizację.

9 grudnia HashiCorp podała, że wykryła nieuprawniony dostęp wewnątrz HCP Terraform, swojej usługi Terraform w chmurze, i ją wyłączyła. Firmy trzymają tam poświadczenia chmurowe, zmienne i stan Terraform, więc to cenny cel. HashiCorp nie podała, jak napastnicy weszli do środka ani czy ma to związek z włamaniem do CI. 11 grudnia usługa wciąż była zawieszona, a HashiCorp podała, że dotknęło to niewielkiej części klientów, których powiadomiono bezpośrednio. Według firmy włamanie do HCP Terraform nie dotyczy Vault, Terraform i innych produktów HashiCorp instalowanych samodzielnie przez klientów.
