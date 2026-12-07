---
# An incident breakdown → lvlulcuma.com/pl/news/incidents/nsa-post-quantum-warning/
title: "„Galaktyczny” atak na postkwantową matematykę i ostrzeżenie NSA, by nie zwlekać"
dek: "30 listopada 2026 roku Anthropic opublikował teoretyczny atak kwantowy na matematykę krat, na której opierają się ML-KEM i ML-DSA. 2 grudnia NSA, powołując się na nieujawnione odkrycia firm AI, wezwała amerykańskie systemy bezpieczeństwa narodowego do natychmiastowego przejścia na kryptografię postkwantową, a agencje USA oświadczyły, że nie ma natychmiastowego i powszechnego zagrożenia."
type: rules
status: unfolding       # unfolding | confirmed | report (the victim or investigators published a full report)
date: 2026-11-30        # when it became public
published: 2026-12-07   # when this breakdown was published
who: "Właściciele, operatorzy i dostawcy amerykańskich systemów bezpieczeństwa narodowego, których NSA wezwała do działania jako pierwszych; w dłuższej perspektywie każda organizacja, która opiera się na szyfrowaniu z kluczem publicznym i podpisach cyfrowych. Żadna organizacja nie zgłosiła ataku."
sector: "Kryptografia; administracja i systemy bezpieczeństwa narodowego"
entry: "Nie było włamania. Firmy AI ujawniły rządowi USA nowe odkrycia w kryptografii. Upubliczniono tylko jedno: teoretyczny atak kwantowy, który wymagałby dużego komputera kwantowego i nie działa przy dzisiejszych rozmiarach kluczy."
impact: "Brak znanego złamania używanego dziś szyfrowania. NSA chce, by systemy bezpieczeństwa narodowego już teraz przyspieszyły przejście na kryptografię postkwantową, Anthropic mówi, że jego wyniki obniżają długoterminowe zaufanie do strukturalnych krat, a pozostałych odkryć nie ujawniono."
timeline:
  - date: 2026-11-16
    text: "Anthropic po raz pierwszy przekazuje wyniki dotyczące krat kilku członkom Cryptography Incident Review Group (CIRG), nowo powstałego zespołu 21 kryptografów, jak zespół podaje później."
  - date: 2026-11-29
    text: "Elon Musk odpisuje „Słyszałem to od kilku osób” pod wpisem na X, według którego jedno z laboratoriów AI mogło złamać 2048-bitowy RSA, co podsyca kilkudniowe plotki."
  - date: 2026-11-30
    text: "Wieczorem Anthropic publikuje cztery prace o kryptografii opartej na kratach, których wyniki znalazły nieudostępnione publicznie modele Claude. Firma zapewnia, że dla dzisiejszych systemów nie ma to praktycznych skutków. Prace nie dotyczą RSA."
  - date: 2026-12-01
    text: "MIT Technology Review i Fortune opisują pierwszą ocenę CIRG: atak jest bardzo daleki od złamania standardów NIST, a jego skala jest „galaktyczna”."
  - date: 2026-12-02
    text: "NSA zaleca właścicielom, operatorom i dostawcom systemów bezpieczeństwa narodowego, by „natychmiast przyspieszyli” przejście na kryptografię postkwantową, i publikuje zalecenia techniczne „Immediate Actions to Push Toward Post-Quantum”."
  - date: 2026-12-02
    text: "Office of the National Cyber Director, NSA i CISA oświadczają, że ostatnie postępy AI „nie stanowią natychmiastowego i powszechnego zagrożenia” dla kryptografii."
  - date: 2026-12-02
    text: "Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI i Oracle we wspólnym oświadczeniu popierają szybsze przejście na postkwantowe algorytmy NIST. Brytyjskie NCSC mówi, że jego harmonogram przejścia się nie zmienia."
detect:
  - "Ustal, jakiej kryptografii już używasz: TLS, VPN, klucze SSH, certyfikaty oraz klucze do podpisywania kodu i firmware oparte na RSA lub krzywych eliptycznych. Taki spis to według NSA pierwszy krok, przed oceną ryzyka i decyzją, co wymienić najpierw."
  - "Szukaj systemów, które nie potrafią wynegocjować TLS 1.3 ani postkwantowej wymiany kluczy. W zaleceniach NSA radzi izolować to, czego nie da się zaktualizować, i obserwować ruch pod kątem słabej kryptografii."
  - "Podchodź ostrożnie do wpisów, że RSA lub inny algorytm „złamano”, dopóki badacze albo agencja nie opublikują szczegółów. Tegotygodniowa plotka o RSA dotyczyła w rzeczywistości zupełnie innej matematyki."
check:
  - "Włącz TLS 1.3 z postkwantową wymianą kluczy, którą oferuje twoje oprogramowanie. Tam, gdzie TLS 1.3 nie ma, NSA wskazuje jako rozwiązanie przejściowe TLS 1.2 z algorytmami CNSA 1.0."
  - "Zapytaj dostawców, kiedy ich produkty będą obsługiwać postkwantowe algorytmy NIST, i wpisuj to do nowych zamówień, tak jak NSA wymaga od systemów bezpieczeństwa narodowego w przypadku CNSA 2.0."
  - "Zacznij od tego, co najtrudniej zmienić później: podpisów firmware i sprzętowych korzeni zaufania, które według NSA po zakupie urządzenia trudno albo nie da się zaktualizować."
  - "Projektuj z myślą o elastyczności kryptograficznej (crypto-agility), by algorytmy dało się szybko wymienić, i używaj najwyższego standardowego poziomu bezpieczeństwa, jaki obsługuje aplikacja, jak radzi CIRG."
unknown:
  - "Jakie odkrycia firmy AI ujawniły rządowi USA i których algorytmów dotyczą. Ani komunikat NSA, ani wspólne oświadczenie ich nie wymieniają."
  - "Czy ostrzeżenie NSA dotyczy prac Anthropic o kratach, czy czegoś innego. Prezes Cloudflare powiedział: „Tak, poinformowano nas o czymś. Tak, to poważna sprawa”, ale treści tego briefingu nie ujawniono."
  - "Dlaczego zalecenia techniczne NSA, w cytacie CSO Online, każą oznaczać krzywe eliptyczne inne niż P-384 i P-521 oraz EdDSA. Kryptograf Filippo Valsorda odczytuje to jako znak, że krzywe takie jak P-256, X25519 i Ed25519 mogą być słabsze, niż sądzono; NSA tego nie potwierdziła."
  - "Czy nowy atak kwantowy da się ulepszyć na tyle, by miał znaczenie. CIRG spodziewa się, że wkrótce zostanie ulepszony, ale kluczowe pytanie brzmi, czy obniży to koszt złamania standardów NIST."
jobs: [cryptographer, cryptography-engineer, pki-engineer, security-architect, ciso]
topics: [post-quantum-migration, pqc-cryptanalysis, quantum-cryptanalysis, public-key-crypto, crypto-governance, cryptography-basics]
sources:
  - name: "NSA: NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems"
    url: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/"
  - name: "The White House: Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities"
    url: "https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf"
  - name: "Fortune: Elon Musk helped spread a rumor that an AI lab had cracked online banking's encryption. Then Anthropic warned about the locks meant to replace it"
    url: "https://fortune.com/2026/12/01/elon-musk-rsa-encryption-rumor-anthropic-claude-post-quantum-lattice-cryptography/"
  - name: "MIT Technology Review: Anthropic's bombshell cryptography breakthrough is kind of fine, actually"
    url: "https://technologyreview.com/2026/12/01/1150237/anthropics-bombshell-cryptography-breakthrough-is-kind-of-fine-actually"
  - name: "Defense One: Post-post-quantum encryption? Research suggests AI might break some 'unbreakable' algorithms"
    url: "https://www.defenseone.com/threats/2026/12/anthropic-research-raises-questions-about-security-post-quantum-encryption/417494/"
  - name: "The Quantum Insider: Anthropic Finds Theoretical Quantum Attack on Math Behind U.S. Security Standards"
    url: "https://thequantuminsider.com/2026/11/30/anthropic-finds-theoretical-quantum-attack-on-math-behind-u-s-security-standards/"
  - name: "Breaking Defense: NSA urges ‘immediate’ shift to post-quantum encryption for National Security Systems"
    url: "https://breakingdefense.com/2026/12/nsa-urges-immediate-shift-to-post-quantum-encryption-for-national-security-systems/"
  - name: "The Hacker News: NSA Urges Immediate Post-Quantum Migration After Undisclosed AI Cryptography Discoveries"
    url: "https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html"
  - name: "CSO Online: NSA urges immediate post-quantum shift after AI labs report cryptography breakthroughs"
    url: "https://www.csoonline.com/article/4256210/nsa-urges-immediate-post-quantum-shift-after-ai-labs-report-cryptography-breakthroughs.html"
  - name: "eWeek: NSA Urges Faster Post-Quantum Migration: What Security Teams Can Check"
    url: "https://www.eweek.com/news/nsa-post-quantum-cryptography-migration/"
  - name: "SecurityWeek: Governments, Tech Giants Urge Faster Transition to Post-Quantum Cryptography"
    url: "https://securityweek.com/governments-tech-giants-urge-faster-transition-to-post-quantum-cryptography"
---

Większość szyfrowania w internecie opiera się dziś na RSA lub krzywych eliptycznych, które wystarczająco duży komputer kwantowy mógłby złamać. Kryptografia postkwantowa zastępuje je matematyką, z którą komputery kwantowe, jak się zakłada, sobie nie poradzą. Pierwsze standardy, wśród nich ML-KEM do uzgadniania kluczy i ML-DSA do podpisów, opierają się na kratach, a rządy i firmy technologiczne już je wdrażają.

Pod koniec listopada w sieci krążyły plotki, że któreś laboratorium AI złamało RSA. To, co Anthropic opublikował wieczorem 30 listopada, było czymś innym: cztery prace z matematyki krat, których wyniki znalazły nieudostępnione publicznie modele Claude, a najważniejsze z nich sprawdzono asystentem dowodzenia Lean. Główny wynik to algorytm kwantowy, który rozwiązuje część problemów matematycznych leżących u podstaw ML-KEM i ML-DSA szybciej niż znane metody, ale tylko dla kluczy dużo dłuższych niż te, których ktokolwiek używa. „Dla rzeczywistych rozmiarów kluczy metoda wciąż jest dramatycznie wolniejsza od istniejących” — napisał Anthropic, dodając, że wyniki „obniżają nasze długoterminowe zaufanie do strukturalnych krat”.

Cryptography Incident Review Group, zespół 21 kryptografów, z których część widziała tę pracę wcześniej, przyznał mu rację. Złamanie w ten sposób nawet najmniejszych standardowych parametrów wymagałoby znacznie więcej niż 2¹⁰⁰⁰ operacji kwantowych: skala ataku jest „galaktyczna”. Zespół radzi dalej przechodzić na kryptografię postkwantową, bo zwłoka zostawia systemy przy algorytmach, które komputer kwantowy złamie dużo łatwiej.

2 grudnia NSA poszła dalej. Wezwała właścicieli, operatorów i dostawców amerykańskich systemów bezpieczeństwa narodowego, by „natychmiast przyspieszyli” przejście, bo czołowe firmy AI ujawniły „niedawne odkrycia, które wpływają na bezpieczeństwo niektórych używanych dziś systemów kryptograficznych”. Nie wskazała ani firm, ani algorytmów. Tego samego dnia biuro Białego Domu ds. cyberbezpieczeństwa, NSA i CISA oświadczyły, że te postępy nie stanowią natychmiastowego i powszechnego zagrożenia, a osiem dużych firm technologicznych wezwało wszystkich do pośpiechu. Dla większości organizacji praktyczna odpowiedź jest taka jak wcześniej, tylko szybciej: wiedzieć, gdzie jest twoja kryptografia, włączać opcje postkwantowe tam, gdzie istnieją, i być gotowym na szybką wymianę algorytmów.
