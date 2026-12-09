'use strict';
(function(r,f){if(typeof module==='object'&&module.exports)module.exports=f();else r.PortalStoryData=f();})(typeof window==='object'?window:globalThis,function(){return {
  "version": 1,
  "profiles": {
    "finanse-": {
      "clip": "finance",
      "pl": {
        "eyebrow": "Pieniądze pod kontrolą. Przynajmniej na ekranie.",
        "headline": "Gdzie się podziała ta wypłata?",
        "lead": "Zakupy, paliwo, jakiś rachunek i nagle miesiąc robi się podejrzanie długi. Smart Finance zbiera te wszystkie kwoty w jednym miejscu. Jest bilans, plan i lista operacji — można wreszcie sprawdzić, co się stało, zamiast prowadzić dochodzenie przy bankomacie.",
        "chapters": [
          [
            "Zaczynamy od pytania: ile właściwie zostało?",
            "Na start dostajesz bilans, przychody, wydatki i ostatnie operacje. Bez zgadywania, co autor miał na myśli. Możesz zostać przy ogólnym obrazie albo zejść do pojedynczego zakupu. Fajne jest właśnie to przejście: jedna mała kwota staje się częścią całego miesiąca. I nagle „przecież prawie nic nie kupowałem” ma szansę spotkać się z rzeczywistością."
          ],
          [
            "Plan jest. Teraz jeszcze życie musi go przeczytać.",
            "Historia transakcji pokazuje to, co już się wydarzyło. Plan miesiąca dotyczy tego, co dopiero nadchodzi: wpływów, opłat i kolejnych zobowiązań. Do tego jest osobny widok majątku i kont. Można przełączać miesiące i porównywać perspektywy, zamiast upychać wszystko w jednej tabeli z przewijaniem do przyszłego czwartku."
          ],
          [
            "Kafelki są ładne, ale ktoś musi policzyć wynik",
            "Pod spodem są formularze, kategorie i reguły przeliczania operacji. Wydatek ma obniżyć bilans, zwrot zachować się inaczej, a nazwa kategorii być czytelna. Niżej pokazuję prawdziwe fragmenty tego kodu. To małe kawałki, ale właśnie z takich rzeczy powstaje aplikacja, która po kliknięciu robi coś więcej niż zmianę koloru przycisku."
          ],
          [
            "Najlepiej po prostu chwilę poklikać",
            "Na filmie są przykładowe zakupy, paliwo i kino. Żadnych prywatnych finansów — to demonstracja przepływu. Obejrzyj, jak wpis trafia do podsumowania, a potem otwórz apkę i zajrzyj do planu miesiąca. Nie trzeba poznawać każdej zakładki. Wystarczy sprawdzić, czy taki sposób ogarniania budżetu w ogóle Ci pasuje."
          ]
        ],
        "features": [
          "Bilans i ostatnie operacje",
          "Plan miesiąca",
          "Majątek i konta",
          "Przegląd kategorii"
        ],
        "closing": "Dobra, zobaczmy, co z tym budżetem.",
        "author": "Chciałem zebrać budżet w jednym miejscu: co wpada, co wychodzi i ile jeszcze czeka na zapłacenie. Bez podróży przez pięć arkuszy. Apka nie zarobi za mnie pieniędzy, ale przynajmniej pokaże, gdzie sobie poszły.",
        "bestTitle": "Dodajesz wydatek. Reszta ekranu łapie temat.",
        "bestBody": "W nagraniu wpisuję przykładową transakcję. Po zapisaniu zmieniają się kwoty i podsumowanie. Niby zwykłe dodawanie, ale dopiero taki przepływ pokazuje, czy całość trzyma się kupy.",
        "discoveries": [
          [
            "Kwoty można schować",
            "Przydatne, kiedy chcesz pokazać aplikację, ale już niekoniecznie stan konta. Interfejs zostaje, liczby nie muszą robić za publiczne ogłoszenie."
          ],
          [
            "Miesiąc nie jest przyspawany na stałe",
            "Możesz przechodzić między miesiącami. Historia i plan dostają dzięki temu sensowny kontekst."
          ],
          [
            "Kategoria ma swoje miejsce",
            "Transakcje nie są tylko listą kwot. Kategorie pomagają zobaczyć, z czego składają się wydatki."
          ]
        ],
        "aiBrief": "Zrób przeglądarkową apkę do domowego budżetu: przychody, wydatki, plan miesiąca i czytelne podsumowanie. Ma się dać normalnie z tego korzystać.",
        "aiComment": "Patrzę przede wszystkim na to, czy jedna operacja sensownie zmienia resztę widoków. Ładny wykres jest miły. Ładny wykres liczący bzdury już trochę mniej.",
        "galleryNotes": [
          "Tu widać bilans po kilku przykładowych wydatkach. Kwoty są demonstracyjne — chodzi o zachowanie interfejsu.",
          "Kolejna operacja zmienia podsumowanie. Warto porównać kwoty i układ kategorii z poprzednim kadrem.",
          "Lista pokazuje, z jakich wpisów składa się wynik. Dopiero tutaj ogólna liczba dostaje konkretne zakupy."
        ],
        "trailerCaptions": [
          "Dodajemy wydatek",
          "Zapis i zmiana bilansu",
          "Transakcje w podsumowaniu"
        ]
      },
      "en": {
        "eyebrow": "Money under control. On screen, at least.",
        "headline": "Where did that pay cheque go?",
        "lead": "Shopping, fuel, a bill or two, and suddenly the month feels very long. Smart Finance puts those numbers together so you can follow what happened without launching a full investigation.",
        "chapters": [
          [
            "From a purchase to the bigger picture",
            "The interesting part starts when individual amounts become useful information. The home screen brings income, expenses, assets and recent activity together. You can move from the balance to a particular entry and look at the same month through several lenses: what happened, what remains to be paid and what is planned."
          ],
          [
            "More than one view of a budget",
            "Transactions tell you about the past; the monthly plan looks ahead. A separate assets view groups accounts and liabilities. Switching months extends the experience beyond a single summary. A small amount-visibility control also lets you look around without displaying every number."
          ],
          [
            "Behind the interface",
            "Every operation has to find its place and affect the summaries. Beneath the cards are data handling, forms and calculations that connect an entry with the rest of the interface. The code below below provide a closer look at that implementation."
          ],
          [
            "See the flow in motion",
            "The recording uses demonstration purchases, fuel and entertainment expenses. Watch a transaction form turn into a summary, then compare it with the interface screenshots. Open the app to explore the overview, monthly plan and transaction flow yourself."
          ]
        ],
        "features": [
          "Balance and recent activity",
          "Monthly plan",
          "Assets and accounts",
          "Spending categories"
        ],
        "closing": "All right. Let us look at that budget.",
        "author": "I wanted one place for money coming in, money going out and bills still waiting. The app will not earn money for me. At least it can show where it went.",
        "bestTitle": "Add an expense. Watch the dashboard catch up.",
        "bestBody": "The recording follows a sample transaction into the summaries. A small interaction, but a useful test of whether the whole app works together.",
        "discoveries": [
          [
            "Hide the amounts",
            "Show the interface without making your account balance part of the presentation."
          ],
          [
            "Move between months",
            "History and planning have somewhere useful to live."
          ],
          [
            "Categories add context",
            "An amount tells you how much. A category helps explain what happened."
          ]
        ],
        "aiBrief": "Build a browser-based household budget app with income, expenses, a monthly plan and readable summaries. Make the everyday flow usable.",
        "aiComment": "I care about whether one transaction updates the other views sensibly. A pretty chart is nice. A pretty chart showing nonsense is less helpful.",
        "galleryNotes": [
          "The balance after a few sample expenses. These are demonstration amounts.",
          "Another entry changes the summary. Compare it with the previous frame.",
          "The list puts actual sample purchases behind the total."
        ],
        "trailerCaptions": [
          "Adding an expense",
          "Saving changes the balance",
          "Transactions in the overview"
        ]
      },
      "screenshots": [
        {
          "image": "assets/public-projects/finanse-start.png",
          "caption": "Przegląd budżetu",
          "captionEn": "Budget overview"
        },
        {
          "image": "assets/public-projects/finanse-plan.png",
          "caption": "Plan miesiąca",
          "captionEn": "Monthly plan"
        }
      ],
      "relatedRepos": [
        "kalorie"
      ],
      "coverName": "Smart Finance"
    },
    "muzyczne-klocki": {
      "clip": "music",
      "pl": {
        "eyebrow": "Trochę klocków. Nagle jest impreza.",
        "headline": "Miały być klocki. Wyszła piosenka.",
        "lead": "Bębny tu, bas obok, do tego jakaś melodia. Muzyczne Klocki pozwalają złożyć utwór bez zaczynania od teorii muzyki. Czasem wychodzi piosenka, czasem bardzo odważna decyzja artystyczna. Najważniejsze, że można od razu próbować dalej.",
        "chapters": [
          [
            "Najpierw układamy. Teoria może chwilę poczekać.",
            "Każdy klocek dokłada dźwięk do większej całości. Ścieżki rozdzielają instrumenty, więc widać, co właściwie buduje utwór. Można zacząć od samych bębnów i stopniowo dorzucać kolejne warstwy. To dobry sposób, żeby usłyszeć różnicę między „jeszcze jeden fajny dźwięk” a „chyba już wystarczy”."
          ],
          [
            "Pianino też się zmieściło",
            "Poza warsztatem ze ścieżkami są instrumenty i dodatkowe zabawy. Można spróbować melodii na pianinie, zajrzeć do miksera albo zmienić sposób zabawy. Tańcząca postać pilnuje, żeby nie zrobiło się zbyt poważnie. Zdjęcia pokazują różne miejsca w aplikacji, a nie ten sam ekran przestawiony o trzy piksele."
          ],
          [
            "Rytm musi się zgadzać także w kodzie",
            "Odtwarzacz musi wiedzieć, kiedy uruchomić kolejny dźwięk. Układ klocków, tempo i czas odtwarzania muszą się spotkać. W kodzie można zobaczyć kawałek tego planowania. Bez tego mielibyśmy kolorową planszę i bardzo luźne podejście do rytmu. Ciekawe jako sztuka, trochę gorzej jako sekwencer."
          ],
          [
            "Twoja piosenka nie musi nikogo pytać o zgodę",
            "Wybierz postać, otwórz warsztat i połącz kilka ścieżek. Potem usuń jeden element albo zmień tempo. Taka mała zmiana potrafi całkiem przestawić charakter utworu. Galeria i zwiastun dają przedsmak, ale sedno jest w aplikacji: kliknąć, posłuchać i zdecydować, czy dokładamy kolejną warstwę."
          ]
        ],
        "features": [
          "Kolorowy sekwencer",
          "Pianino i instrumenty",
          "Tempo i ścieżki",
          "Tańczące postacie"
        ],
        "closing": "Dobra, kto dzisiaj robi za producenta?",
        "author": "W tym projekcie chodzi mi o zabawę: dokładam dźwięk i od razu słyszę, co zrobiłem. Bez egzaminu z nut na wejściu. A jeśli bas trochę przesadzi z ambicjami, zawsze można go zdjąć ze ścieżki.",
        "bestTitle": "Naciskasz odtwarzanie i klocki zaczynają grać",
        "bestBody": "To prawdziwy demonstracyjny utwór w aplikacji. Nagranie na stronie jest bez dźwięku, ale pokazuje odtwarzanie i układ ścieżek. Brzmienia sprawdzisz już po uruchomieniu.",
        "discoveries": [
          [
            "Tempo zmienia więcej, niż się wydaje",
            "Ten sam układ klocków może nabrać zupełnie innego charakteru. Sprawdź to przed dokładaniem następnych instrumentów."
          ],
          [
            "Pianino to osobny plac zabaw",
            "Możesz wyjść poza układanie gotowych elementów i popróbować własnych melodii."
          ],
          [
            "Postać też ma swoje zdanie",
            "Tańczący bohater jest częścią wizualnej zabawy. Projekt nie udaje poważnego studia nagrań."
          ]
        ],
        "aiBrief": "Zbuduj kolorowy muzyczny warsztat: ścieżki z klocków, odtwarzanie, tempo i instrumenty. Dziecko ma móc coś stworzyć przez zabawę.",
        "aiComment": "Tutaj sam wygląd nie wystarczy. Klocki muszą sensownie łączyć się z odtwarzaniem. I o ten moment mi chodzi: dokładam element, a utwór naprawdę się zmienia.",
        "galleryNotes": [
          "Demonstracyjny utwór jest już ułożony. Widać, jak poszczególne ścieżki składają się na całość.",
          "Trwa odtwarzanie. To zapis działającego sekwencera, nie animowana makieta.",
          "Dalszy fragment tego samego utworu. Dźwięk pozostawiam aplikacji — tutaj materiał jest niemy."
        ],
        "trailerCaptions": [
          "Gotowy układ ścieżek",
          "Odtwarzanie utworu",
          "Przewijamy warsztat"
        ]
      },
      "en": {
        "eyebrow": "A few blocks. Suddenly there is a party.",
        "headline": "It started with blocks. Now it is a song.",
        "lead": "Drums here, bass over there, maybe a melody. Build a track without starting with music theory. Sometimes it becomes a song; sometimes a bold artistic decision. Either way, you can try again.",
        "chapters": [
          [
            "Build a song before studying the theory",
            "Each block is a small sound idea. Placed alongside others, it becomes part of a larger arrangement. Separate tracks make the roles of the instruments visible, while tempo changes the character of the song. Start with a simple beat and add another layer."
          ],
          [
            "A workshop full of discoveries",
            "The sequencer is only the beginning. A piano invites melodic experiments, a mixer offers another way to play and dancing characters add movement. The gallery follows different parts of the same application, from arranging a song to exploring instruments."
          ],
          [
            "When the interface meets sound",
            "A music interface has to connect what you see with what you hear. Track edits affect playback and controls need to stay understandable. The source excerpts offer a look at the real implementation behind this relationship."
          ],
          [
            "Try an idea of your own",
            "The trailer and recording show a demonstration song in the actual interface. Choose a character and combine a few tracks in the app. A small change can alter the whole arrangement. Recordings here are silent; explore the sounds inside the application."
          ]
        ],
        "features": [
          "Colourful sequencer",
          "Piano and instruments",
          "Tempo and tracks",
          "Dancing characters"
        ],
        "closing": "Right. Who is producing today?",
        "author": "I like the immediate response: add a sound and hear what changed. No music exam at the door. If the bass gets too ambitious, take it off the track.",
        "bestTitle": "Press play. The blocks become a track.",
        "bestBody": "Actual playback of a demonstration arrangement. The recording here is silent; open the app to hear the sounds.",
        "discoveries": [
          [
            "Try the tempo first",
            "The same blocks can feel surprisingly different at another speed."
          ],
          [
            "The piano has its own playground",
            "Try making melodies rather than only arranging blocks."
          ],
          [
            "Your character joins in",
            "The dancing character keeps this firmly in the world of play."
          ]
        ],
        "aiBrief": "Build a colourful music workshop with block tracks, playback, tempo and instruments. Let children create by playing.",
        "aiComment": "Good looks alone will not do the job. A block has to change what plays. That immediate connection is the interesting part.",
        "galleryNotes": [
          "A demonstration arrangement shows how the tracks fit together.",
          "Playback in the actual sequencer, rather than a mockup.",
          "A later moment in the same track. Open the app for sound."
        ],
        "trailerCaptions": [
          "An arranged set of tracks",
          "Playing the song",
          "Exploring the workshop"
        ]
      },
      "screenshots": [
        {
          "image": "assets/public-projects/muzyka-warsztat.png",
          "caption": "Muzyczny warsztat",
          "captionEn": "Music workshop"
        },
        {
          "image": "assets/public-projects/muzyka-pianino.png",
          "caption": "Pianino i instrumenty",
          "captionEn": "Piano and instruments"
        }
      ],
      "relatedRepos": [
        "pip-angielski",
        "angielski"
      ],
      "coverName": "Muzyczne Klocki"
    },
    "angielski": {
      "clip": "english",
      "pl": {
        "eyebrow": "Słówka, które miały nie uciec z pamięci",
        "headline": "Znam to słowo. Tylko jeszcze go nie pamiętam.",
        "lead": "Słowo z filmu, coś z rozmowy i kolejna konstrukcja, którą wypadałoby wreszcie ogarnąć. Mój angielski daje temu wspólne miejsce: lista, powtórki, gramatyka i testy. Bez udawania, że po jednym kliknięciu człowiek zacznie śnić po angielsku.",
        "chapters": [
          [
            "Zbieramy słowa z normalnego życia",
            "Nie każde nowe słowo trzeba od razu wrzucać do wielkiego kursu. Czasem wystarczy je zapisać i mieć do czego wrócić. W aplikacji można porządkować własny materiał, oddzielać znane słowa i szukać konkretnych wpisów. Z luźnej kolekcji zaczyna robić się coś, co da się normalnie przeglądać."
          ],
          [
            "Jeden temat, kilka podejść",
            "Dodawanie, lista, nauka, gramatyka i testy mają swoje miejsca. Można zmienić sposób pracy bez przenoszenia się do innej aplikacji. Gdy same słówka nie wystarczają, jest gdzie zajrzeć po konstrukcję zdania. A gdy teoria zaczyna mieszać się w głowie, można sprawdzić ją w innym trybie."
          ],
          [
            "Wyszukiwanie ma oszczędzać klikania",
            "Na nagraniu widać prosty filtr tematów. Wpisujesz tekst i zmienia się zawartość widoku. W kodzie pod spodem są podobne zależności: wybór użytkownika, stan aplikacji i to, co ostatecznie pojawia się na ekranie. Brzmi niepozornie, ale bez tego mielibyśmy bardzo ładną listę, którą trzeba czytać od początku za każdym razem."
          ],
          [
            "Nie obiecuję językowego objawienia",
            "To narzędzie do sprawdzenia i pomysł na własny warsztat nauki. Możesz zacząć od gramatyki, obejrzeć listę albo dodać kilka słów. Najlepiej wybrać jedną czynność i zobaczyć, czy pasuje Ci taki przepływ. Reszta zakładek nigdzie nie ucieknie. W przeciwieństwie do słówka, którego człowiek nie zapisał."
          ]
        ],
        "features": [
          "Własna lista słów",
          "Nauka i powtórki",
          "Zagadnienia gramatyczne",
          "Testy"
        ],
        "closing": "Zajrzyj. Może akurat to słówko zostanie na dłużej.",
        "author": "Lubię pomysł nauki z rzeczy, na które faktycznie trafiam. Stąd własna lista i różne sposoby wracania do materiału. A zakładka „znam” brzmi przyjemnie — dobrze jeszcze, żeby pamięć była tego samego zdania.",
        "bestTitle": "Wpisujesz temat i gramatyka robi się mniej straszna",
        "bestBody": "W nagraniu filtruję zagadnienia słowem „present”. Zostają konkretne pozycje, zamiast całej ściany tematów. Mała rzecz, ale właśnie takie rzeczy ułatwiają korzystanie.",
        "discoveries": [
          [
            "Nie tylko lista",
            "Osobne tryby pomagają wracać do materiału w różny sposób."
          ],
          [
            "Gramatykę można zawęzić",
            "Wyszukiwanie pozwala przejść od dużej kolekcji zagadnień do konkretnego tematu."
          ],
          [
            "Własne słowa mają sens",
            "Materiał może pochodzić z tego, co czytasz i oglądasz, zamiast z przypadkowej listy."
          ]
        ],
        "aiBrief": "Zrób osobisty warsztat do angielskiego: własne słówka, powtórki, gramatyka i testy. Poszczególne widoki mają się ze sobą dogadywać.",
        "aiComment": "Najbardziej interesuje mnie przejście od zapisanej informacji do użytecznej nauki. Sama długa lista słówek byłaby łatwa. Pytanie, czy chce się do niej wrócić.",
        "galleryNotes": [
          "Widok zagadnień gramatycznych w działającej aplikacji.",
          "Filtr zawęża tematykę — można skupić się na konkretnej konstrukcji.",
          "Dalszy widok listy po interakcji. To rzeczywista zawartość aplikacji."
        ],
        "trailerCaptions": [
          "Lista zagadnień",
          "Szukamy: present",
          "Wracamy do listy"
        ]
      },
      "en": {
        "eyebrow": "Words that were supposed to stick",
        "headline": "I know this word. I just cannot remember it.",
        "lead": "A word from a video, a phrase from a conversation and some grammar worth revisiting. Vocabulary, practice and tests get one home. Fluent dreams are not included.",
        "chapters": [
          [
            "Start with your own vocabulary",
            "Personal learning begins with words you actually encounter. The app provides a place for them and distinguishes familiar vocabulary from items that need practice. Searching and sorting help you return to a particular piece of material."
          ],
          [
            "Several ways to learn",
            "Adding words, browsing a list, practising, studying grammar and taking tests have separate places in the interface. You can change the task without changing tools. The screenshots explore the grammar section and the form for adding material."
          ],
          [
            "Small interactions matter",
            "The recording shows a search narrowing the grammar topics. It is a simple interaction that reveals how an input changes what the screen displays. The code below below give another perspective on the rules behind that interface."
          ],
          [
            "Choose your own starting point",
            "Open the grammar section, explore the list or add a word. A personal tool is worth trying, even without a promise of instant fluency. The images and recording help you explore its character before opening the application."
          ]
        ],
        "features": [
          "Your vocabulary list",
          "Practice and revision",
          "Grammar topics",
          "Tests"
        ],
        "closing": "Take a look. Maybe this word will stick.",
        "author": "I like learning from things I actually encounter. That is the idea behind a personal list and different ways to revisit it. The “known” label sounds good; hopefully memory agrees.",
        "bestTitle": "Type a topic. Make the grammar list manageable.",
        "bestBody": "The recording filters topics with “present”. A small interaction that saves a lot of browsing.",
        "discoveries": [
          [
            "More than a list",
            "Different modes give you different ways back into the material."
          ],
          [
            "Narrow the grammar topics",
            "Search for something specific rather than browsing everything."
          ],
          [
            "Use words from your own life",
            "Collect things you actually read or hear."
          ]
        ],
        "aiBrief": "Create a personal English workshop with vocabulary, revision, grammar and tests, with views that work together.",
        "aiComment": "The interesting bit is turning saved information into something worth practising. A long list alone is not much of a reason to return.",
        "galleryNotes": [
          "Grammar topics in the working app.",
          "The search narrows the available topics.",
          "Another view after interacting with the grammar list."
        ],
        "trailerCaptions": [
          "Grammar topics",
          "Searching for: present",
          "Back to the list"
        ]
      },
      "screenshots": [
        {
          "image": "assets/public-projects/angielski-gramatyka.png",
          "caption": "Gramatyka",
          "captionEn": "Grammar"
        },
        {
          "image": "assets/public-projects/angielski-dodaj.png",
          "caption": "Dodawanie słówek",
          "captionEn": "Adding vocabulary"
        }
      ],
      "relatedRepos": [
        "pip-angielski",
        "muzyczne-klocki"
      ],
      "coverName": "Mój angielski"
    },
    "gra_skoczek": {
      "clip": "jumper",
      "pl": {
        "eyebrow": "Jeszcze jedna próba. Serio, ostatnia.",
        "headline": "To tylko jedna platforma. Dasz radę, nie?",
        "lead": "Postać, przepaść i odwieczny pomysł: „teraz na pewno przeskoczę”. Skoczek zamienia przeglądarkę w planszę. Jest ruch, skakanie i bardzo szybka weryfikacja własnej pewności siebie.",
        "chapters": [
          [
            "Cała zabawa mieści się między dwiema krawędziami",
            "Odległość, wysokość i moment skoku robią tu większą robotę niż długi samouczek. Wybierasz poziom, ruszasz i zaczynasz wyczuwać postać. Po kilku próbach wiadomo już więcej niż po przeczytaniu całego opisu. Ale skoro tu jesteś, pokażę jeszcze, z czego ten mały świat się składa."
          ],
          [
            "Świat musi działać także wtedy, gdy ruszysz z miejsca",
            "Teren, tło, bohater i przeszkody razem budują planszę. Na zdjęciu można obejrzeć wygląd, ale dopiero ruch zdradza, czy elementy faktycznie ze sobą współpracują. Dlatego jest tu nagranie rozgrywki. Bez teatralnego przesuwania jednej grafiki w lewo i nazywania tego silnikiem gry."
          ],
          [
            "Pod spodem ktoś ciągle przelicza następną klatkę",
            "Pętla gry aktualizuje stan, rysuje scenę i zaczyna od nowa. Sterowanie musi trafić do postaci, a pozycja bohatera zgadzać się z terenem i kamerą. Niżej można zajrzeć do prawdziwego kodu tej konstrukcji. Kilka linijek wygląda niewinnie, dopóki nie przypomnisz sobie, ile razy na sekundę wracają do pracy."
          ],
          [
            "Opis się kończy. Platformy niestety nie.",
            "Galeria pokazuje świat, a zwiastun daje krótką próbkę ruchu. Najważniejszy jest jednak przycisk uruchomienia. Wybierz poziom i sprawdź, czy postać zachowuje się tak, jak oczekujesz. Zawsze można powiedzieć, że to była próba techniczna. Nawet przy piątym podejściu."
          ]
        ],
        "features": [
          "Prawdziwa rozgrywka",
          "Wybór poziomu",
          "Ruch i skoki",
          "Świat rysowany w przeglądarce"
        ],
        "closing": "Twoja kolej. Tylko bez „ostatniej próby” przez godzinę.",
        "author": "W platformówce lubię to, że niczego nie trzeba długo tłumaczyć. Widać krawędź, jest przycisk skoku — reszta wychodzi w praktyce. Chciałem mieć coś, co można po prostu odpalić i sprawdzić. Najlepiej samemu, bo oglądanie cudzych skoków jest podejrzanie łatwe.",
        "bestTitle": "Tutaj nie rusza się obrazek. Tutaj ktoś naprawdę skacze.",
        "bestBody": "To fragment faktycznej rozgrywki: postać porusza się po planszy i wykonuje skoki. Widać, jak zmienia się położenie bohatera i widok świata.",
        "discoveries": [
          [
            "Sterowanie ma własny stan",
            "Gra pamięta naciśnięcia, zamiast traktować klawiaturę jak przypadkową serię kliknięć."
          ],
          [
            "Każda klatka to kolejna decyzja",
            "Ruch i rysowanie muszą iść razem, żeby świat nie rozjeżdżał się z bohaterem."
          ],
          [
            "Poziom wybierasz przed wejściem na planszę",
            "Można rozejrzeć się po dostępnej strukturze gry, zanim zacznie się skakanie."
          ]
        ],
        "aiBrief": "Zrób działającą platformówkę w przeglądarce: postać, plansze, sterowanie, skoki i świat, który reaguje na gracza.",
        "aiComment": "Tu można mieć piękne tło i nadal zrobić kiepską grę. Patrzę na to, co się dzieje po naciśnięciu przycisku. Postać ma reagować, a nie prowadzić negocjacje.",
        "galleryNotes": [
          "Początek demonstracyjnej rozgrywki. Postać jest już na planszy.",
          "Kolejny moment ruchu i skoków — porównaj pozycję bohatera.",
          "Dalszy fragment tego samego przejścia. Całość pochodzi z działającej gry."
        ],
        "trailerCaptions": [
          "Ruszamy na planszę",
          "Skok za skokiem",
          "Jeszcze kawałek dalej"
        ]
      },
      "en": {
        "eyebrow": "One more try. Last one, honestly.",
        "headline": "It is only one platform. How hard can it be?",
        "lead": "A character, a gap and the familiar thought: this jump will definitely work. Skoczek turns a browser tab into a quick test of timing and confidence.",
        "chapters": [
          [
            "Between the platforms",
            "Distance, height and timing form the language of a platform game. Select a level and explore how the character moves. Each attempt helps you understand the relationship between your input and the next landing."
          ],
          [
            "A world that actually moves",
            "The terrain, background, character and obstacles create a playable space together. The recording shows that relationship during real gameplay: movement, jumps and a changing view rather than a moving illustration."
          ],
          [
            "The game loop underneath",
            "Each frame requires an update and a new drawing. Movement, terrain contact and camera position need to work together so that actions make sense. The code below shows some of the rules behind the action."
          ],
          [
            "Watch, then take a turn",
            "Screenshots show the visual world; playing reveals its rhythm. The demonstration follows a series of movements and jumps. Launch the game, choose a level and discover how quickly you can get a feel for it."
          ]
        ],
        "features": [
          "Actual gameplay",
          "Level selection",
          "Movement and jumping",
          "A browser-rendered world"
        ],
        "closing": "Your turn. Try to make that last attempt the last one.",
        "author": "A platform game does not need a long introduction. There is an edge and a jump button. I wanted something you could launch and try, because other people’s jumps always look suspiciously easy.",
        "bestTitle": "Actual jumps. Actual gameplay.",
        "bestBody": "The character moves and jumps through a real level. Watch the position and the view change together.",
        "discoveries": [
          [
            "Controls have their own state",
            "Button presses become part of the game state."
          ],
          [
            "Every frame needs another update",
            "Movement and drawing have to agree."
          ],
          [
            "Choose a level first",
            "Explore the level selection before jumping in."
          ]
        ],
        "aiBrief": "Make a working browser platform game with levels, controls, jumping and a world that responds to the player.",
        "aiComment": "A lovely background cannot rescue bad controls. I care about what happens after a button press. The character should move, not negotiate.",
        "galleryNotes": [
          "The demonstration run is underway.",
          "Another moment of movement and jumping. Compare the character position.",
          "A later frame from the same real play session."
        ],
        "trailerCaptions": [
          "Into the level",
          "Jump after jump",
          "A little further"
        ]
      },
      "screenshots": [
        {
          "image": "assets/public-projects/skoczek-gra.png",
          "caption": "Pierwsza kraina: Polana",
          "captionEn": "First world: Meadow"
        },
        {
          "image": "assets/public-projects/skoczek-menu.png",
          "caption": "Wybór krainy",
          "captionEn": "World selection"
        }
      ],
      "relatedRepos": [
        "pip-angielski",
        "systemos_web"
      ],
      "coverName": "Skoczek"
    },
    "kalorie": {
      "clip": "calories",
      "pl": {
        "eyebrow": "Kroki same się nie zrobią. Kliknięcia już tak.",
        "headline": "Trochę ruchu, trochę wody, trochę porządku.",
        "lead": "Krok & Kcal zbiera codzienne zapisy w jednym widoku. Kroki, woda i podsumowanie dnia mają swoje miejsce. Nie zrobi spaceru za użytkownika — tę funkcję technologia nadal bezczelnie zostawia człowiekowi.",
        "chapters": [
          [
            "Nie każdy zapis potrzebuje wielkiego raportu",
            "Czasem chodzi po prostu o to, żeby dodać informację i wiedzieć, gdzie później jej szukać. Aplikacja zbiera drobne czynności w jeden ekran dnia. Zamiast rozrzuconych notatek jest wspólny punkt odniesienia. Mała rzecz, ale właśnie takie rzeczy potrafią ułatwić codzienne korzystanie."
          ],
          [
            "Przycisk ma dawać widoczny rezultat",
            "Dodajesz wodę albo kroki i interfejs powinien od razu to pokazać. Na nagraniu widać ręczne wpisy demonstracyjne, bez prywatnych danych zdrowotnych. Można spokojnie obejrzeć reakcję aplikacji i porównać kolejne kadry. To dużo ciekawsze niż samo zapewnienie, że „wszystko jest interaktywne”."
          ],
          [
            "Liczby nie biorą się z ozdobnego kafelka",
            "Pod spodem jest stan dnia, aktualizacja zapisów i reguły podsumowań. W kodzie widać też liczenie serii dni z osiągniętym celem. Wygląda to jak mały wskaźnik, ale ktoś musi ustalić, co właściwie liczy. Inaczej zostaje tylko ładny numerek i bardzo duża wiara w jego sens."
          ],
          [
            "Sprawdź, czy taki układ Ci pasuje",
            "Po uruchomieniu obejrzyj ekran startowy i sposób dodawania danych. To gotowy projekt do przeklikania, nie obietnica zdrowotnego cudu. Liczby w materiałach są przykładami. Można dzięki nim zobaczyć mechanikę, a potem samemu ocenić, czy interfejs jest wygodny i co od razu rzuca się w oczy."
          ]
        ],
        "features": [
          "Dzienne podsumowanie",
          "Ręczny zapis kroków",
          "Dodawanie wody",
          "Czytelne wskaźniki"
        ],
        "closing": "Zajrzyj. Spacer nadal trzeba zrobić samemu.",
        "author": "Chciałem czytelnego miejsca na kilka codziennych zapisów. Bez wyprawy przez dziesięć ekranów, żeby dodać wodę. W demonstracji wpisuję przykładowe wartości ręcznie. Gdyby od kliknięcia naprawdę przybywało kroków, byłoby już po problemie.",
        "bestTitle": "Kilka kliknięć i dzień wygląda inaczej",
        "bestBody": "W nagraniu dodaję demonstracyjne kroki i wodę. Wskaźniki reagują na wpisy, więc można prześledzić zwykły codzienny przepływ.",
        "discoveries": [
          [
            "Woda ma szybki przycisk",
            "Mały wpis nie musi oznaczać otwierania dużego formularza."
          ],
          [
            "Seria dni jest liczona",
            "W źródłach widać regułę sprawdzania kolejnych dni z osiągniętym celem."
          ],
          [
            "Dzień ma wspólne podsumowanie",
            "Poszczególne zapisy spotykają się w jednym widoku zamiast żyć osobno."
          ]
        ],
        "aiBrief": "Zbuduj prostą apkę do zapisywania kroków i wody, z podsumowaniem dnia oraz widoczną reakcją na nowe wpisy.",
        "aiComment": "Oceniam przede wszystkim wygodę drobnych czynności. Jeśli zapisanie szklanki wody wymaga więcej wysiłku niż jej przyniesienie, coś poszło nie tak.",
        "galleryNotes": [
          "Stan aplikacji z demonstracyjnymi danymi.",
          "Po kolejnych wpisach zmieniają się wskaźniki. Warto porównać ten kadr z poprzednim.",
          "Dalszy etap pokazu kroków i wody. To wpisy ręczne, nie odczyt z czujników."
        ],
        "trailerCaptions": [
          "Dodajemy kroki",
          "Wskaźniki reagują",
          "Dokładamy wodę"
        ]
      },
      "en": {
        "eyebrow": "Clicks are easy. Steps still take a little effort.",
        "headline": "Some movement, some water, a bit of order.",
        "lead": "Steps, water and a daily summary get one home in Krok & Kcal. Walking is still the user’s job. Technology has been oddly stubborn about that.",
        "chapters": [
          [
            "A different view of a day",
            "A record does not need to be a large report. Adding water or a step count can already make the dashboard tell a story. The application brings these small actions together in one place."
          ],
          [
            "An interface that responds",
            "The recording manually adds demonstration steps and water. Each button press changes the dashboard. It is a simple way to show the interaction without using private health information. The gallery captures several moments of that process."
          ],
          [
            "From an event to a summary",
            "A button press starts a data update that needs to appear in the relevant parts of the view. That continuity makes the interface useful. Actual source excerpts offer a small window into the implementation."
          ],
          [
            "Explore the daily flow",
            "Launch the app to inspect its start screen and data-entry controls. The figures shown here are demonstration entries, not measurements or health advice. Explore it as a completed interface experiment and see how its daily flow is organised."
          ]
        ],
        "features": [
          "Daily overview",
          "Manual step entries",
          "Water entries",
          "Readable indicators"
        ],
        "closing": "Take a look. The walk is still up to you.",
        "author": "I wanted a readable place for a few daily entries, without a tour of ten screens just to add water. The recording uses manual demonstration values. If clicks actually counted as steps, we would be done.",
        "bestTitle": "A few entries change the day view.",
        "bestBody": "Manually added sample steps and water update the indicators. Follow the everyday interaction directly.",
        "discoveries": [
          [
            "A quick water button",
            "A small entry does not need a large form."
          ],
          [
            "Streaks follow a rule",
            "The source checks successive days against the goal."
          ],
          [
            "One daily overview",
            "Individual entries meet in the same view."
          ]
        ],
        "aiBrief": "Build a simple steps-and-water log with a daily overview and clear responses to new entries.",
        "aiComment": "Small tasks should be easy. Logging a glass of water should not take more effort than fetching it.",
        "galleryNotes": [
          "The app with demonstration values.",
          "The indicators change after more entries.",
          "Later in the demonstration. These are manual entries, not sensor readings."
        ],
        "trailerCaptions": [
          "Adding steps",
          "Indicators respond",
          "Adding water"
        ]
      },
      "screenshots": [
        {
          "image": "assets/public-projects/kalorie-start.png",
          "caption": "Ekran startowy i profil lokalny",
          "captionEn": "Welcome screen and local profile"
        },
        {
          "image": "assets/project-stories/calories-24f1b1d31b0575a5-2.jpg",
          "caption": "Kroki i podsumowanie dnia",
          "captionEn": "Steps and the daily overview"
        }
      ],
      "relatedRepos": [
        "finanse-"
      ],
      "coverName": "Krok & Kcal"
    },
    "systemos_web": {
      "clip": "horizon",
      "pl": {
        "eyebrow": "Miała być strona. Zrobił się pulpit.",
        "headline": "Windowsa nie instalujemy. Okna już tak.",
        "lead": "Horizon Web OS otwierasz w zwykłej karcie, a potem trafiasz na pulpit z oknami i ustawieniami. Trochę znajomo, trochę po swojemu. Przeglądarka udaje tutaj znacznie większy świat, niż sugerowałby zwykły adres strony.",
        "chapters": [
          [
            "Karta przeglądarki dostała większe ambicje",
            "Zamiast zwykłego układu strony jest pulpit. Znajome okna i elementy sterowania pomagają się rozejrzeć bez czytania instrukcji. To nadal webowa symulacja, nie nowy system operacyjny do instalacji. Właśnie na tym polega zabawa: użyć zwykłych technologii strony, żeby zbudować wrażenie osobnego miejsca."
          ],
          [
            "Zmiana motywu robi całkiem sporą różnicę",
            "Nagranie pokazuje Horizon Studio i przełączanie wyglądu. Można porównać, jak ten sam pulpit prezentuje się w różnych kolorach. To dobry przykład funkcji, którą łatwiej pokazać niż długo opisywać. Dlatego obok tekstu są kadry i film. Tu akurat „zobacz sam” ma konkretny rezultat."
          ],
          [
            "Okna muszą wiedzieć, które jest na wierzchu",
            "Otwieranie, zamykanie, ustawienia, pozycje i widoczność — mały pulpit potrzebuje całego zestawu zasad. Z zewnątrz wygląda to jak jeden świat. W środku są funkcje, które muszą się dogadywać. Można niżej obejrzeć prawdziwy kawałek tej konstrukcji, zamiast wierzyć na słowo, że pod spodem odbywa się magia."
          ],
          [
            "Najwięcej widać po otwarciu pierwszego okna",
            "Przejdź przez ekran wejściowy i rozejrzyj się po pulpicie. Sprawdź dostępne narzędzia i ustawienia wyglądu. Nie trzeba robić z tego nowego miejsca pracy. Wystarczy chwilę pobawić się pomysłem, że zwykła strona internetowa postanowiła zostać całym środowiskiem."
          ]
        ],
        "features": [
          "Webowy pulpit",
          "Okna i aplikacje",
          "Horizon Studio",
          "Motywy wyglądu"
        ],
        "closing": "Wejdź na pulpit. Zobacz, co się otwiera.",
        "author": "W tym pomyśle bawi mnie samo odwrócenie sytuacji: wchodzisz na stronę, a ona zachowuje się jak osobne środowisko. Można otwierać okna, zmieniać wygląd i się rozejrzeć. Spokojnie, niczego nie instalujemy na partycji z ważnymi zdjęciami.",
        "bestTitle": "Ten sam pulpit, dwa różne nastroje",
        "bestBody": "W Horizon Studio przełączam motywy Amethyst i Ocean. Widać prawdziwą zmianę wyglądu środowiska, a nie podmianę zdjęcia w prezentacji.",
        "discoveries": [
          [
            "Studio wyglądu",
            "Motywy zmieniają charakter tego samego pulpitu. Nagranie pokazuje konkretną zmianę."
          ],
          [
            "Okna są elementami strony",
            "To webowy interfejs reagujący na normalne działania użytkownika."
          ],
          [
            "Znajomy język sterowania",
            "Otwieranie i zamykanie nie wymagają uczenia się wszystkiego od zera."
          ]
        ],
        "aiBrief": "Zrób webowe środowisko z pulpitem, oknami, narzędziami i personalizacją. Ma przypominać osobny świat, ale działać jako strona.",
        "aiComment": "Patrzę na to, czy pulpit daje coś poza tapetą. Okna i ustawienia muszą reagować. Sama ładna plansza byłaby prostsza — ale po co wtedy te wszystkie ikony?",
        "galleryNotes": [
          "Horizon Studio w demonstracyjnym środowisku.",
          "Motyw zmienia wygląd pulpitu i okien.",
          "Kolejny moment tej samej sesji personalizacji."
        ],
        "trailerCaptions": [
          "Horizon Studio",
          "Zmieniamy motyw",
          "Pulpit w nowej odsłonie"
        ]
      },
      "en": {
        "eyebrow": "A web page with desktop ambitions",
        "headline": "No operating system installation required.",
        "lead": "Open a normal tab and find a desktop with windows and settings. Familiar conventions, a different interpretation and rather more ambition than a plain page.",
        "chapters": [
          [
            "A page becomes an environment",
            "A desktop is a familiar starting point. Recognisable windows and controls invite exploration in a different setting. This is a web desktop simulation made from page elements, rather than a separate operating system installed on a computer."
          ],
          [
            "Change its character",
            "The recording follows Horizon Studio as it switches between the Amethyst and Ocean themes. The same environment takes on a different look. Compare the desktop and windows in the screenshots and the motion recording."
          ],
          [
            "Many small rules, one desktop",
            "Windows need visibility, position and focus management. Settings and interface events add more behaviour. What appears to be one coherent environment consists of many cooperating pieces of code. The excerpts below reveal a few of those pieces."
          ],
          [
            "Step inside",
            "The trailer introduces the environment and the demonstration follows a personalisation scenario. Launch it, pass the entry screen and explore the available windows. Opening, switching and changing settings reveal the project naturally."
          ]
        ],
        "features": [
          "Browser desktop",
          "Windows and apps",
          "Horizon Studio",
          "Visual themes"
        ],
        "closing": "Step inside. See what opens.",
        "author": "I like the reversal: you open a website and it behaves like its own environment. Open windows, change the look, explore a little. Your photo partition can relax.",
        "bestTitle": "One desktop. Two different moods.",
        "bestBody": "Horizon Studio switches between Amethyst and Ocean in the actual environment.",
        "discoveries": [
          [
            "A visual studio",
            "Themes change the character of the same desktop."
          ],
          [
            "Windows are page elements",
            "This is a web interface responding to your actions."
          ],
          [
            "Familiar controls",
            "Opening and closing do not need a new manual."
          ]
        ],
        "aiBrief": "Build a browser desktop with windows, tools and personalisation. Give it the feeling of a separate environment while keeping it a website.",
        "aiComment": "A desktop needs more than wallpaper. The windows and settings have to respond. Otherwise those icons are making rather big promises.",
        "galleryNotes": [
          "Horizon Studio in the demonstration environment.",
          "A theme changes the desktop and windows.",
          "Another moment from the same personalisation session."
        ],
        "trailerCaptions": [
          "Horizon Studio",
          "Changing the theme",
          "A different desktop mood"
        ]
      },
      "screenshots": [
        {
          "image": "assets/public-projects/horizon-desktop.png",
          "caption": "Pulpit Horizon",
          "captionEn": "Horizon desktop"
        },
        {
          "image": "assets/public-projects/horizon-login.png",
          "caption": "Ekran logowania",
          "captionEn": "Login screen"
        }
      ],
      "relatedRepos": [
        "claudeos"
      ],
      "coverName": "Horizon Web OS"
    },
    "claudeos": {
      "clip": "desktop",
      "pl": {
        "eyebrow": "Pulpit z kategorii: a czemu nie?",
        "headline": "Kalkulator, pliki i małe komputerowe zamieszanie.",
        "lead": "MójSystem / ClaudeOS bierze znajomy pulpit i składa go jeszcze raz w przeglądarce. Są narzędzia, okna i miejsce na trochę odkrywania. Takie „a zobaczmy, czy da się to zrobić” w działającej formie.",
        "chapters": [
          [
            "Ikona obiecuje, że coś za nią jest",
            "Notatnik, pliki, kalkulator — nazwy są znajome, więc można od razu zacząć klikać. Interfejs nie wymaga uczenia się wszystkiego od początku. Ciekawe jest to, czy kolejne narzędzia naprawdę tworzą wspólne środowisko. Jedna działająca ikona to początek. Kilka okien obok siebie robi już zupełnie inne wrażenie."
          ],
          [
            "Otwarte okno chce być najważniejsze",
            "Gdy pojawia się drugie narzędzie, trzeba ustalić, które jest aktywne i co dzieje się z resztą. Nagranie pokazuje tę codzienną komputerową choreografię: działanie w kalkulatorze, otwarcie plików i zmianę miejsca okna. Bez udawania zaawansowanej pracy. Po prostu kilka normalnych czynności, które mają działać razem."
          ],
          [
            "To nadal przeglądarka, tylko dostała przebranie",
            "Okna są elementami interfejsu, a ich zachowaniem zarządza JavaScript. Fokus, kolejność i przywracanie narzędzi muszą mieć swoje reguły. Niżej jest oryginalny kod odpowiedzialny za część tej logiki. Widać, jak z kilku instrukcji robi się zachowanie, które znamy z normalnego pulpitu."
          ],
          [
            "Sprawdź, czy ręka sama wie, gdzie kliknąć",
            "Otwórz narzędzie, potem następne, przesuń okno i zobacz, jak zmienia się aktywny program. W tym projekcie przyjemność jest właśnie w małych reakcjach. Nie trzeba tworzyć wielkiego dokumentu. Wystarczy sprawdzić, czy ten przeglądarkowy komputer potrafi przez chwilę przekonać do swojego pomysłu."
          ]
        ],
        "features": [
          "Pulpit z ikonami",
          "Pliki i notatnik",
          "Kalkulator",
          "Ruchome okna"
        ],
        "closing": "Otwórz okno. Potem drugie. Wiesz, jak to idzie.",
        "author": "Najbardziej lubię tu zwykłe czynności w trochę niezwykłym miejscu. Otwieram kalkulator, obok pliki, przesuwam okno — i nagle strona zaczyna przypominać komputer. Prawdziwego systemu tym nie zastępuję. Bawię się tym, jak daleko można pociągnąć sam interfejs.",
        "bestTitle": "Kalkulator liczy, pliki się otwierają, okno wędruje",
        "bestBody": "W pokazie wpisuję działanie 7 × 8, otwieram pliki i przesuwam okno. Proste czynności, które razem pokazują charakter całego pulpitu.",
        "discoveries": [
          [
            "Aktywne okno trafia na wierzch",
            "W źródłach widać zmianę kolejności i oznaczenia nieaktywnych okien."
          ],
          [
            "Nie każde narzędzie otwiera się w nieskończoność",
            "Obsługa pojedynczej instancji pozwala wrócić do już istniejącego okna."
          ],
          [
            "Małe narzędzia tworzą większą całość",
            "Kalkulator i pliki stają się ciekawsze, kiedy korzystasz z nich obok siebie."
          ]
        ],
        "aiBrief": "Zbuduj przeglądarkowy pulpit z prostymi narzędziami, ruchomymi oknami i wspólnym sposobem obsługi.",
        "aiComment": "Najważniejsze, żeby zwykłe klikanie nie rozbijało iluzji po dwóch sekundach. Otwieram okno i oczekuję okna. Niby niewiele, a już jest co programować.",
        "galleryNotes": [
          "Narzędzie na uruchomionym pulpicie demonstracyjnym.",
          "Kalkulator i praca z oknami w tej samej sesji.",
          "Dalszy moment pokazu: środowisko reaguje na otwieranie i przesuwanie."
        ],
        "trailerCaptions": [
          "7 razy 8",
          "Otwieramy pliki",
          "Przesuwamy okno"
        ]
      },
      "en": {
        "eyebrow": "A desktop from the “why not?” department",
        "headline": "Files, a calculator and a little desktop chaos.",
        "lead": "ClaudeOS rebuilds familiar desktop ideas inside a browser. Tools, windows and a reason to explore: a working version of “let us see if this is possible”.",
        "chapters": [
          [
            "An icon invites curiosity",
            "Each desktop icon promises something concrete. Familiar tools make it possible to start exploring immediately. Files, a notepad and a calculator share one environment rather than appearing as unrelated pages."
          ],
          [
            "Windows working together",
            "Things become more interesting when another tool opens, focus changes and the workspace needs arranging. The recording shows calculator input, opening files and moving a window. The screenshots capture moments from those actual interactions."
          ],
          [
            "A desktop made from page elements",
            "The browser is still underneath. Interface elements, event handling and state management create the desktop experience. It is a web experiment, not an installed operating system. The source excerpts identify real files and link to their implementation."
          ],
          [
            "Ordinary tasks in an unusual place",
            "Explore the icons, open a few tools and move between windows. The experience comes from small interactions working together. The trailer and gallery offer a preview; launching the project lets you explore it directly."
          ]
        ],
        "features": [
          "Desktop icons",
          "Files and notepad",
          "Calculator",
          "Movable windows"
        ],
        "closing": "Open a window. Then another. You know how it goes.",
        "author": "Ordinary actions in an unusual place are the fun part. A calculator here, files there, move a window, and the page starts feeling like a computer. I am exploring the interface, not replacing an operating system.",
        "bestTitle": "Calculate, open files, move the window.",
        "bestBody": "The demonstration enters 7 × 8, opens files and drags a window. Small actions reveal the environment.",
        "discoveries": [
          [
            "The active window comes forward",
            "Focus changes both order and visual state."
          ],
          [
            "Some tools reuse their window",
            "Single-instance handling restores an existing window."
          ],
          [
            "Small tools make a bigger environment",
            "Files and a calculator get more interesting side by side."
          ]
        ],
        "aiBrief": "Build a browser desktop with small tools, movable windows and a consistent way to use them.",
        "aiComment": "Ordinary clicks should not break the illusion immediately. I open a window and expect a window. A small expectation, with quite a bit of code behind it.",
        "galleryNotes": [
          "A tool on the running demonstration desktop.",
          "Calculator use and window interaction in the same session.",
          "Later in the demonstration: opening and moving windows."
        ],
        "trailerCaptions": [
          "7 times 8",
          "Opening files",
          "Moving a window"
        ]
      },
      "screenshots": [
        {
          "image": "assets/project-stories/desktop-overview.png",
          "caption": "Pulpit po uruchomieniu",
          "captionEn": "The running desktop"
        }
      ],
      "relatedRepos": [
        "systemos_web"
      ],
      "coverName": "MójSystem / ClaudeOS"
    },
    "pip-angielski": {
      "clip": "pip",
      "pl": {
        "eyebrow": "Angielski bez miny jak przed kartkówką",
        "headline": "Odkryj kartę. Słówko przyjdzie przy okazji.",
        "lead": "Pip łączy angielski z małymi grami i kolorowym światem. Najpierw jest coś do zrobienia: odkryć, dopasować, zapamiętać. Język nie stoi w drzwiach z dziennikiem i nie pyta od razu o wszystkie czasy.",
        "chapters": [
          [
            "Najpierw dajmy powód, żeby kliknąć",
            "W małej grze zadanie jest jasne: wybierz, odkryj, dopasuj. Słówko pojawia się w kontekście działania. Kolor i ilustracje pomagają wejść w ten świat bez poczucia, że właśnie zaczyna się sprawdzian. Można się pomylić, wrócić i spróbować jeszcze raz. Tak po prostu."
          ],
          [
            "Memory nie potrzebuje wielkiego wstępu",
            "Odkrywanie kart jest znajome, więc odbiorca szybko łapie zasady. Potem liczy się reakcja aplikacji: co zostaje odkryte, kiedy sprawdzana jest para i co można wybrać dalej. Na filmie i kadrach jest rzeczywista zabawa. Nic nie udaje kliknięcia, które ma dopiero kiedyś powstać."
          ],
          [
            "Kolorowe karty mają całkiem konkretne zasady",
            "W kodzie trzeba pamiętać stan odkrytych kart, zablokować niektóre ruchy i sprawdzić dopasowanie. Jest też losowanie kolejności. Z zewnątrz to lekka zabawa, ale pod spodem nie wystarczy napisać „niech się dzieje”. Niżej pokazuję kawałki implementacji, które nadają temu porządek."
          ],
          [
            "Sprawdź, co zapamiętasz po kilku kartach",
            "Po uruchomieniu możesz zajrzeć do Memory i wybrać kilka elementów. Potem rozejrzeć się po innych dostępnych aktywnościach. Zwiastun tylko otwiera drzwi. Najważniejsza jest własna próba i to, czy po jednej rundzie ma się ochotę kliknąć jeszcze raz. Oczywiście tylko raz."
          ]
        ],
        "features": [
          "Nauka przez zabawę",
          "Gra Memory",
          "Kolorowy interfejs",
          "Krótkie aktywności"
        ],
        "closing": "Dobra, odkryjmy jeszcze jedną kartę.",
        "author": "W Pip chodzi mi o ciekawość. Najpierw chcę zobaczyć, co kryje karta, a dopiero potem orientuję się, że po drodze pojawiło się słowo. Taki kierunek podoba mi się znacznie bardziej niż wielka lista do wykucia na wejściu.",
        "bestTitle": "Jeszcze ta karta. Może tutaj jest para?",
        "bestBody": "Nagranie pokazuje prawdziwą rundę Memory i odkrywanie kolejnych elementów. Znajome zasady pozwalają od razu skupić się na zabawie.",
        "discoveries": [
          [
            "Losowa kolejność robi robotę",
            "Karty nie muszą czekać za każdym razem w tych samych miejscach."
          ],
          [
            "Podczas sprawdzania pary są zasady",
            "Nie każde kliknięcie powinno od razu odkrywać następny element."
          ],
          [
            "Język jest częścią działania",
            "Słowa spotykasz przy okazji aktywności, zamiast zaczynać od samej listy."
          ]
        ],
        "aiBrief": "Zbuduj przyjazną apkę do angielskiego dla dzieci: krótkie aktywności, kolorowe elementy i nauka przez zabawę.",
        "aiComment": "Interesuje mnie, czy zabawa daje powód do następnego kliknięcia. Same słówka z kolorowym tłem to jeszcze nie gra. Karty muszą mieć zasady, a aplikacja reagować.",
        "galleryNotes": [
          "Memory podczas rzeczywistej demonstracji.",
          "Kolejne odkryte elementy pokazują stan rozgrywki.",
          "Następny moment tej samej rundy. Można porównać, co pozostało na planszy."
        ],
        "trailerCaptions": [
          "Pierwsze odkryte karty",
          "Szukamy pary",
          "Jeszcze jedno odkrycie"
        ]
      },
      "en": {
        "eyebrow": "English without the surprise-test face",
        "headline": "Turn a card. Meet a word along the way.",
        "lead": "Small games bring English into a colourful world. There is something to discover, match and remember before anyone starts listing grammar rules at the door.",
        "chapters": [
          [
            "A small activity invites another try",
            "Choose, match and remember: a game offers a clear immediate task. Language becomes part of that activity. Colour and illustrations give Pip a friendly character, with curiosity as the starting point."
          ],
          [
            "Memory reveals the character",
            "The recording focuses on turning cards. Familiar rules make the scenario easy to follow while showing how the application responds. The gallery captures actual play rather than mockups."
          ],
          [
            "Simple play needs clear rules",
            "A memory game needs to track open cards, check matches and respond to another choice. The code below provide a look beneath the colourful interface and show part of that implementation."
          ],
          [
            "Choose an activity",
            "Launch the app and try a few Memory cards, then explore the other available activities. The trailer offers a quick introduction and the recording follows a specific sequence. Your own clicks reveal the pace of the experience."
          ]
        ],
        "features": [
          "Learning through play",
          "Memory game",
          "Colourful interface",
          "Small activities"
        ],
        "closing": "All right. Just one more card.",
        "author": "Curiosity comes first for me here. I want to see the card, and a word arrives along the way. I like that direction much more than a huge list to memorise before starting.",
        "bestTitle": "One more card. Maybe the match is here?",
        "bestBody": "Actual Memory play with successive cards being revealed. Familiar rules let you get straight to the activity.",
        "discoveries": [
          [
            "Shuffle changes the round",
            "Cards do not need to occupy the same positions every time."
          ],
          [
            "Pair checks need rules",
            "Not every click should reveal another card immediately."
          ],
          [
            "Words join the activity",
            "Language becomes part of doing something."
          ]
        ],
        "aiBrief": "Build a friendly children’s English app with short activities, colourful elements and learning through play.",
        "aiComment": "A game needs a reason for the next click. Words on a colourful background are only a start; the cards need rules and the app needs to respond.",
        "galleryNotes": [
          "Memory during the actual demonstration.",
          "More cards reveal the state of the round.",
          "Another moment from the same round. Compare the board."
        ],
        "trailerCaptions": [
          "The first cards",
          "Looking for a pair",
          "One more card"
        ]
      },
      "screenshots": [
        {
          "image": "assets/project-stories/pip-overview.png",
          "caption": "Quiz obrazkowy",
          "captionEn": "Picture quiz"
        },
        {
          "image": "assets/project-stories/pip-300fea2fbab84ca6-2.jpg",
          "caption": "Memory w trakcie rundy",
          "captionEn": "A Memory round in progress"
        }
      ],
      "relatedRepos": [
        "muzyczne-klocki",
        "angielski"
      ],
      "coverName": "Pip"
    }
  }
};});
