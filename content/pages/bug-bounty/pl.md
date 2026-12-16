---
# Bug bounty hub → lvlulcuma.com/pl/bug-bounty/
# One way into bug bounty, written up as an ordered path that readers can follow in the same order. The page lists:
# the path (phases and numbered steps from content/bug-bounty/path.yml, their words under `path:` below; a step becomes
# a link once its page in content/bug-bounty/steps/ is published), the findings (content/bug-bounty/findings/), the
# learning path of the Roadmap job in `theory: job:`, the lab ideas whose `jobs:` include that job, and the jobs in
# `jobs: list:`. Everything on the page is in this front matter, short, because the page is built to be read at a
# glance; "What bug bounty is" (`what:` and `basics:`) stays high level, like every overview page: the details belong on
# the steps and the topic pages. Words under `basics:` may hold <b> and <a>.
updated: 2026-12-16
title: "Bug bounty"
intro: "Organizacje zapraszają zewnętrznych badaczy do szukania błędów bezpieczeństwa w swoich systemach według opublikowanych zasad, a wiele z nich płaci za każdy potwierdzony raport. Ten dział to jedna droga do tej pracy, opisana krok po kroku, więc możesz przejść te same kroki samodzielnie."
start:
  here: "Zacznij tutaj"
  latest: "Najnowszy krok"           # shown once more than one step is written up
  glance: "Cała ścieżka w skrócie"
  steps: "Opisano {n} z {total}"   # under a phase's squares
  later: "Kroki zostaną zaplanowane później"   # a phase whose steps aren't planned yet
what: "Czym jest bug bounty"
basics:
  intro: "Podstawy w kilka minut, przed pierwszym krokiem."
  kinds:
    - title: "Program bug bounty"
      text: "Organizacja zaprasza do testowania części swoich systemów według swoich zasad. Za prawidłowy raport przysługuje nagroda, a poważniejsze błędy są zwykle wyceniane wyżej."
    - title: "Program ujawniania podatności (VDP)"
      text: "To samo zaproszenie, ale za prawidłowy raport zwykle przysługuje podziękowanie i uznanie, a nie pieniądze."
  more: 'Program jest <b>publiczny</b>, gdy może w nim wziąć udział każdy, i <b>prywatny</b>, gdy tylko zaproszeni badacze (<a href="https://www.hackerone.com/blog/understanding-public-and-private-bug-bounties-and-vulnerability-disclosure-programs">HackerOne</a>). Wiele programów działa na platformach takich jak HackerOne, Bugcrowd, Intigriti czy YesWeHack, gdzie publikuje się politykę i wysyła raporty.'
  permission:
    label: "Najpierw zgoda"
    text: 'Testowanie systemu bez zgody właściciela jest nielegalne, nawet w najlepszych intencjach (<a href="https://kb.intigriti.com/en/articles/5247238-community-code-of-conduct">kodeks postępowania Intigriti</a>). Polityka programu jest właśnie tą zgodą: obejmuje tylko wymieniony w niej zakres (scope) — domeny, aplikacje i API, które wolno testować — i tylko własne systemy organizacji.'
    safe: 'Wiele polityk zawiera też <b>bezpieczną przystań</b> (safe harbor): obietnicę, że badania prowadzone w dobrej wierze i zgodnie z zasadami będą traktowane jako autoryzowane i nie spotkają się z krokami prawnymi. Nigdy nie obejmuje ona działań w złej wierze, takich jak badania prowadzone w celu wymuszenia (<a href="https://docs.hackerone.com/en/articles/8494502-safe-harbor-overview-faq">HackerOne</a>).'
  rules:
    heading: "Sześć zasad z niemal każdej polityki"
    intro: "Każda polityka jest inna, więc przeczytaj ją w całości, zanim zaczniesz."
    items:
      - '<b>Testuj tylko to, co jest w zakresie.</b> Jeśli masz wątpliwości, zapytaj program, zanim zaczniesz.'
      - '<b>Używaj własnych kont testowych</b>, nigdy cudzych.'
      - '<b>Oglądaj jak najmniej danych osobowych</b> — tyle, ile trzeba, by udowodnić błąd — i nigdy ich nie pobieraj ani nie przechowuj.'
      - '<b>Uruchamiaj narzędzia automatyczne ostrożnie</b> i w granicach limitu żądań programu.'
      - '<b>Wysyłaj raporty przez platformę</b> i nie kontaktuj się z firmą w inny sposób.'
      - '<b>Nie publikuj niczego o raporcie, dopóki nie dostaniesz zgody.</b> Intigriti wymaga pisemnej zgody zarówno swojej, jak i firmy; w HackerOne zależy to od ustawień ujawniania w danym programie (<a href="https://hackerone.com/guidelines">HackerOne</a>).'
  report:
    heading: "Co dzieje się z raportem"
    send: "Wysyłasz raport."
    check: "Ktoś po stronie programu albo zespół triażu platformy sprawdza, czy błąd jest prawdziwy i da się go odtworzyć."
    accepted: "Przyjęty"
    closed: "Zamknięty"
    # The accepted outcome first, then the ways a report is closed.
    outcomes:
      - name: "Triaged"
        text: "Przyjęty i przekazany do naprawy."
      - name: "Duplikat (duplicate)"
        text: "Zespół już wiedział o problemie albo ktoś zgłosił go wcześniej."
      - name: "Informacyjny (informative)"
        text: "Prawdziwy, ale nie wymaga działań."
      - name: "Niemający zastosowania (not applicable)"
        text: "Nie da się go odtworzyć albo nie pokazuje wpływu na bezpieczeństwo."
    source: 'Źródło: <a href="https://docs.hackerone.com/en/articles/8475030-report-states">stany raportów HackerOne</a>'
    lesson: "Dlatego dwie umiejętności liczą się tak samo jak samo znajdowanie błędów: szukanie tam, gdzie inni nie zaglądali, i pisanie raportów, które łatwo potwierdzić."
path:
  heading: "Ścieżka"
  intro: "Cztery etapy: dwa pierwsze budują umiejętności w laboratoriach ćwiczeniowych, trzeci skupia się na jednym prawdziwym programie, a czwarty przechodzi do programów, które płacą. Każdy etap kończy się punktem kontrolnym — wynikiem, który musi zostać osiągnięty, zanim zacznie się kolejny. Przechodź kroki po kolei: krok staje się linkiem, gdy tylko zostanie opisany, ze wszystkimi zadaniami po kolei, więc można przejść go samodzielnie."
  legend:   # the key above the path
    done: "Opisany"
    next: "Następny"
    todo: "Planowany"
    gate: "Punkt kontrolny"
  count: "Opublikowano {n} z {total}"   # steps with their own page, out of all planned steps
  weeks: "Tygodnie {a}–{b}"             # the weeks of the plan a phase covers
  gate: "Punkt kontrolny {n}"           # the box that closes a phase
  passed: "Zaliczony {date}"
  coming: "Planowany na {date}"         # a planned step, by the Sunday it's due
  soon: "Wkrótce"                       # a planned step whose day has passed
  published: "Opublikowany {date}"
  later: "Kroki tego etapu zostaną zaplanowane, gdy ścieżka do niego dotrze, z uwzględnieniem tego, co pokażą wcześniejsze etapy. Kroki na prawdziwych programach nigdy nie podają nazwy programu."
  phases:
    1:
      name: "Podstawowe klasy podatności i czytanie aplikacji"
      goal: "Klasy podatności, od których warto zacząć, przećwiczone w laboratoriach, oraz nawyk czytania aplikacji przez jej ruch sieciowy i JavaScript."
      gate: "Ukończone laboratoria PortSwigger na poziomie Practitioner z kontroli dostępu, uwierzytelniania, logiki biznesowej i testowania API."
    2:
      name: "Kolejne klasy podatności, rekonesans i pierwszy program"
      goal: "Pozostałe popularne klasy podatności, pierwszy skrypt mapujący powierzchnię ataku programu i przemyślany wybór miejsca na prawdziwy start."
      gate: "Skrypt rekonesansu działa samodzielnie i wybrany jest jeden program na cały etap 3."
    3:
      name: "Dogłębna praca nad jednym programem"
      goal: "Trzy miesiące na jednym prawdziwym programie: dogłębne poznanie jego aplikacji, testowanie rola po roli i wysyłanie raportów."
      gate: "Program przyjął pierwszy prawidłowy raport."
    4:
      name: "Płatne programy i trudniejsze klasy"
      goal: "Przejście do programów, które płacą, i trudniejsze klasy podatności, takie jak request smuggling i cache poisoning (zatruwanie pamięci podręcznej)."
      gate: "Wypłacona pierwsza nagroda za błąd o poziomie ważności co najmniej średnim."
  steps:
    1:
      title: "Skonfiguruj Burpa, przeglądarkę testową i dwa konta"
      line: "Środowisko pracy dla wszystkich kolejnych kroków: Burp Suite Community, osobny profil przeglądarki kierujący przez niego ruch i dwa konta testowe do porównań."
    2:
      title: "Kontrola dostępu i IDOR"
      line: "Co się dzieje, gdy aplikacja sprawdza, kim jesteś, ale nie sprawdza, czego możesz dotknąć, i jak pokazują to dwa konta."
    3:
      title: "Logowanie, 2FA i reset hasła"
      line: "Gdzie psują się procesy logowania: linki do resetu, które da się odgadnąć lub użyć ponownie, drugi składnik, który można pominąć, sesje, które nigdy nie wygasają."
    4:
      title: "Przetestuj aplikację z dwiema rolami w Autorize"
      line: "Automatycznie powtarzaj każde żądanie jako drugi użytkownik, żeby brakujące sprawdzenia uprawnień wychodziły na jaw już podczas przeglądania."
    5:
      title: "Logika biznesowa i sytuacje wyścigu"
      line: "Błędy, których skanery nie wyłapią: kroki w złej kolejności, przekroczone limity, dwa żądania wysłane w tej samej chwili."
    6:
      title: "API i masowe przypisanie"
      line: "Znajdź API za aplikacją, sprawdź, czego oczekuje, i wyślij pola, które powinno ignorować."
    7:
      title: "Fałszowanie żądań po stronie serwera (SSRF)"
      line: "Spraw, by serwer pobrał adres za ciebie, i sprawdź, do czego w ten sposób sięga."
    8:
      title: "XSS i czytanie JavaScriptu"
      line: "Znajdź, gdzie twoje dane trafiają na stronie, i czytaj JavaScript aplikacji w poszukiwaniu ukrytych endpointów i parametrów."
    9:
      title: "OAuth i JWT"
      line: "Logowanie przez inną usługę i podpisane tokeny: błędy, przez które ktoś może zalogować się jako ktoś inny."
    10:
      title: "CSRF i CORS"
      line: "Żądania, które przeglądarka wysyła w twoim imieniu, i nagłówki decydujące, które inne strony mogą odczytać odpowiedź."
    11:
      title: "Wstrzykiwanie SQL i NoSQL"
      line: "Gdy dane wejściowe stają się częścią zapytania do bazy danych, i jak to potwierdzić bez szkody dla danych."
    12:
      title: "Pierwszy potok rekonesansu"
      line: "Skrypt, który znajduje subdomeny i działające strony programu oraz oznacza, co się zmieniło od ostatniego uruchomienia."
    13:
      title: "Przesyłanie plików, path traversal i XXE"
      line: "Sposoby, by zmusić serwer do zapisania, odczytania lub przetworzenia plików, których nie powinien."
    14:
      title: "Wybierz pierwszy program"
      line: "Jak czytać zasady i zakres (scope) programu i wybrać taki, który jest wart trzech miesięcy uwagi."
    15:
      title: "Zmapuj dowolną aplikację webową w dwie godziny"
      line: "Pierwsze przejście, które powtórzysz na każdej aplikacji: jej funkcje, role, żądania i miejsca warte bliższego przyjrzenia się."
    16:
      title: "Sprawdź macierz ról i wyślij pierwsze raporty"
      line: "Sprawdź każdą akcję dla każdej roli i pisz raporty, które zespół triażu szybko potwierdzi."
findings:
  heading: "Znaleziska"
  intro: "Prawdziwe raporty z tej ścieżki, każdy opublikowany dopiero wtedy, gdy program zgodził się na jego ujawnienie: co znaleziono, jak i co to pokazuje."
  empty: "Nie ma jeszcze znalezisk. Prawdziwe programy zaczynają się w etapie 3."
theory:
  job: bug-bounty-hunter   # the Roadmap job whose learning path this page lists (content/roadmap/jobs/<job>/learn.yml)
  heading: "Teoria, która za tym stoi"
  intro: "Tematy potrzebne łowcy błędów w programach bug bounty, od pierwszych kroków do poziomu eksperta. Każdy krok ścieżki odsyła do tych, z których korzysta. Temat staje się linkiem, gdy tylko dostanie własną stronę."
  pages: "Napisano {n} z {total}"   # {n} topics with their own page, out of {total}
  full: "Pełna ścieżka z opisem każdego tematu"
labs:
  heading: "Ćwicz w laboratorium"
  intro: "Celowo podatne aplikacje na własnym komputerze: miejsce, by wypróbować technikę, zanim użyjesz jej w prawdziwym programie."
  empty: "Pomysły na laboratorium do testowania aplikacji webowych są w przygotowaniu."
jobs:
  heading: "Dokąd to prowadzi"
  intro: "Zawody, w których te same umiejętności przydają się na co dzień, każdy z własną ścieżką nauki."
  list: [bug-bounty-hunter, penetration-tester, appsec-engineer, vulnerability-researcher]   # Roadmap job folders
---
