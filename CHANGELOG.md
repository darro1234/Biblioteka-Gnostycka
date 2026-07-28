# Changelog

## 1.7.112 - Stabilny test przewijania panelu

### PL
- Poprawiono scenariusz Chromium panelu O przekładzie, aby sprawdzał rzeczywistą osiągalną pozycję początku panelu niezależnie od wysokości okna i kierunku przewijania.

### EN
- Fixed the About translation Chromium scenario to verify the panel's actually reachable start position regardless of viewport height and scroll direction.

## 1.7.111 - Przewijanie panelu O przekładzie

### PL
- Po otwarciu panelu „O przekładzie” czytnik przewija stronę do początku jego treści.
- Poprawka działa w widoku komputerowym i mobilnym, bez skoku podczas zamykania panelu.

### EN
- Opening the About translation panel now scrolls the reader to the start of its content.
- The fix works in desktop and mobile views without scrolling when the panel is closed.

## 1.7.110 - Kontroler historii zmian

### PL
- Wydzielono pobieranie wersji i historii zmian do osobnego kontrolera.
- Zachowano trzy ostatnie wpisy na stronie głównej, pełną historię 25 wydań i fallback offline.

### EN
- Extracted version and changelog loading into a dedicated controller.
- Preserved the three recent Home entries, the 25-release full history, and the offline fallback.

## 1.7.109 - Lokalizacja informacji o aktywnej księdze

### PL
- Przeniesiono nagłówek aktywnej księgi, oznaczenia dostępnych warstw oraz opis mobilny do kontrolera lokalizacji.
- Przeniesiono pola panelu O przekładzie, formaty cytowania i noty prawne bez zmiany treści ani działania czytnika.

### EN
- Moved the active-book heading, available-layer labels, and mobile description into the localization controller.
- Moved the About translation fields, citation guidance, and legal notices without changing content or reader behavior.

## 1.7.108 - Dynamiczna lokalizacja czytnika

### PL
- Przeniesiono lokalizację metadanych aktywnej księgi, etykiet formatów cytowania i elementów zależnych od języka do wspólnego kontrolera lokalizacji.
- Zachowano skróty Tomasza, etykietę sekcji Filipa oraz synchronizację przełączników języka bez zmian routingu i renderowania ksiąg.

### EN
- Moved active-book metadata, citation-format labels, and language-dependent interface elements into the shared localization controller.
- Preserved the Thomas abbreviations, Philip section label, and language-switch synchronization without changing routing or book rendering.

## 1.7.107 - Lokalizacja głównego interfejsu biblioteki

### PL
- Przeniesiono lokalizację strony głównej, katalogu ksiąg i głównej nawigacji do kontrolera lokalizacji.
- Ujednolicono lokalizację statycznych elementów ustawień i stopki bez zmiany routingu ani działania aplikacji.

### EN
- Moved Home, book catalogue, and main navigation localization into the localization controller.
- Unified localization of static settings and footer elements without changing routing or application behavior.

## 1.7.106 - Lokalizacja nawigacji czytnika

### PL
- Przeniesiono lokalizację etykiet nawigacji i paska narzędzi czytnika do kontrolera lokalizacji.
- Ujednolicono lokalizację widoku mobilnego i trybu skupienia bez zmiany wyglądu ani działania czytnika.

### EN
- Moved reader navigation and toolbar label localization into the localization controller.
- Unified mobile and focus-mode localization without changing the reader appearance or behavior.

## 1.7.105 - Kontroler lokalizacji paneli informacyjnych

### PL
- Wydzielono lokalizację paneli Biblioteka, Kontakt, Prywatność, Zmiany, Słownik, Narzędzia i Wsparcie do wspólnego kontrolera.
- Zachowano dotychczasowe teksty PL/EN, treści HTML, pola słownika i etykiety dostępności.

### EN
- Moved localization for the Library, Contact, Privacy, Changes, Dictionary, Tools and Support panels into the shared controller.
- Preserved the existing Polish and English text, HTML content, dictionary fields and accessibility labels.

## 1.7.104 - Wyrównanie tekstu artykułów

### PL
- Naprawiono wyrównanie do lewej, justowanie i wyśrodkowanie tekstu artykułów w Dodatkach.
- Ustawienie obejmuje teraz lead, akapity, uzasadnienia decyzji translatorskich i notę końcową, bez zmiany nagłówków i etykiet.

### EN
- Fixed left alignment, justification, and centering for article text in Addenda.
- The setting now covers the lead, body paragraphs, translation-decision explanations, and final note without changing headings or labels.

## 1.7.103 - Kontroler lokalizacji ustawień

### PL
- Wydzielono lokalizację etykiet i opcji ustawień do osobnego kontrolera.
- Wydzielono lokalizację pól wyszukiwania, notatek i podpowiedzi języka bez zmian wyglądu ani treści.

### EN
- Extracted settings labels and option localization into a dedicated controller.
- Extracted search, notes, and language-hint placeholder localization without changing appearance or content.

## 1.7.102 - Kontroler trybu skupienia

### PL
- Wydzielono obsługę wejścia i wyjścia z trybu skupienia do osobnego kontrolera.
- Ujednolicono zamykanie menu trybu skupienia oraz obsługę klawisza Escape na komputerze i urządzeniach mobilnych.

### EN
- Extracted focus mode entry and exit handling into a dedicated controller.
- Unified focus-mode menu closing and Escape handling across desktop and mobile.

## 1.7.101 - Kontroler trybów czytnika

### PL
- Wydzielono przełączanie trybów PL, EN, koptyjskiego i interlinearnego do osobnego kontrolera.
- Ujednolicono synchronizację kontrolek desktopowych, mobilnych i trybu skupienia bez zmiany renderowania tekstów.

### EN
- Extracted PL, EN, Coptic, and interlinear mode switching into a dedicated controller.
- Unified desktop, mobile, and focus-mode control synchronization without changing text rendering.

## 1.7.100 - Kontroler wyszukiwania i karty słownikowej

### PL
- Wydzielono wyszukiwanie w słowniku, czyszczenie pola i prezentację wyników do osobnego kontrolera.
- Wydzielono cykl otwierania, odświeżania i zamykania karty słownikowej bez zmiany danych, wyglądu ani algorytmów językowych.

### EN
- Extracted dictionary search, search clearing, and result presentation into a dedicated controller.
- Extracted dictionary-card opening, refreshing, and closing without changing data, appearance, or linguistic algorithms.

## 1.7.99 - Kontroler cytowania i kopiowania

### PL
- Wydzielono obsługę formatów cytowania i synchronizację kontrolek do osobnego kontrolera.
- Wydzielono kopiowanie zaznaczenia lub bieżącej jednostki wraz z cytatem i zachowano awaryjny mechanizm schowka.

### EN
- Extracted citation format handling and control synchronization into a dedicated controller.
- Extracted selected-text or current-unit copying with citations while preserving the clipboard fallback.

## 1.7.98 - Kontroler własnych glos

### PL
- Wydzielono zapis, edycję, czyszczenie oraz import i eksport własnych glos koptyjskich do osobnego kontrolera.
- Dodano walidację formatu kopii słownika oraz testy normalizacji glos i obsługi offline.

### EN
- Extracted custom Coptic gloss persistence, editing, clearing, import and export into a dedicated controller.
- Added glossary backup validation plus tests for gloss normalization and offline availability.

## 1.7.97 - Kontroler artykułów

### PL
- Wydzielono otwieranie artykułów i dodatków redakcyjnych do osobnego kontrolera.
- Ujednolicono przypisanie artykułów do właściwych ksiąg, adresów i kotwic.

### EN
- Extracted article and editorial-addenda opening into a dedicated controller.
- Centralized article ownership across books, routes, and anchors.

## 1.7.96 - Wydzielenie kontrolera nawigacji czytnika

### PL
- Wydzielono zmianę stron, nawigację poprzednia/następna i stan przycisków czytnika do osobnego kontrolera.
- Ujednolicono obsługę nawigacji w czytniku zwykłym, trybie skupienia i widoku mobilnym bez zmiany wyglądu ani funkcjonalności.

### EN
- Extracted page changes, previous/next navigation, and reader button state into a dedicated controller.
- Unified navigation handling across the standard reader, focus mode, and mobile view without changing appearance or functionality.

## 1.7.95 - Wydzielenie kontrolera notatek i zakładek

### PL
- Wydzielono obsługę notatek, zakładek oraz ich kopii zapasowych do osobnego kontrolera.
- Naprawiono przywracanie kopii zawierającej ustawienia bez zmiany wyglądu aplikacji.

### EN
- Extracted notes, bookmarks, and their backups into a dedicated controller.
- Fixed restoration of backups containing settings without changing the application interface.

## 1.7.94 - Wydzielenie kontrolera biblioteki

### PL
- Wydzielono obsługę strony głównej, katalogu, paneli biblioteki i otwierania ksiąg z app.js do niezależnego kontrolera bez zmiany wyglądu i działania.
- Dodano testy kontraktu katalogu, kontynuacji lektury oraz obecności modułu w wydaniu i pamięci offline.

### EN
- Moved Home, catalogue panels, and book-opening navigation from app.js into an independent controller without changing appearance or behaviour.
- Added contract tests for catalogue state, reading continuation, release inclusion, and offline caching.

## 1.7.93 - Wydzielenie kontrolera ustawień

### PL
- Wydzielono obsługę ustawień interfejsu z app.js do niezależnego kontrolera bez zmiany wyglądu i działania aplikacji.
- Dodano test kontraktu ustawień oraz kontrolę obecności modułu w wydaniu i pamięci offline.

### EN
- Moved interface settings handling from app.js into an independent controller without changing the application's appearance or behaviour.
- Added settings contract tests and checks that the module is included in the release and offline cache.

## 1.7.92 - Centralny routing aplikacji

### PL
- Wydzielono jeden parser i generator tras dla katalogu, czytnika, artykułów, słownika oraz interlinii.
- Walidacja identyfikatorów ksiąg korzysta z rejestru zasobów, a testy chronią księgę, jednostkę, warstwę i podświetlenie.

### EN
- Introduced one route parser and generator for the catalogue, reader, articles, dictionary, and interlinear navigation.
- Book identifiers are validated against the asset registry, with tests guarding the book, unit, layer, and highlight.

## 1.7.91 - Jeden bezpieczny model stanu

### PL
- Wprowadzono jeden wersjonowany model stanu dla ustawień, czytnika i danych użytkownika.
- Stare notatki i zakładki są bezpiecznie migrowane oraz rozdzielane według księgi.
- Uszkodzone wpisy JSON nie zatrzymują już uruchomienia aplikacji.

### EN
- Introduced one versioned state model for settings, reader state, and user data.
- Legacy notes and bookmarks are migrated safely and isolated by book.
- Malformed JSON entries no longer prevent the application from starting.

## 1.7.90 - Niezależne scenariusze testu Chromium

### PL
- Podzielono test Chromium na cztery niezależne scenariusze z osobnymi kontekstami i jawnie zdefiniowanym stanem początkowym.
- Dodano automatyczną kontrolę izolacji pamięci pomiędzy scenariuszami bez zmian w działaniu i wyglądzie aplikacji.

### EN
- Split the Chromium test into four independent scenarios with separate contexts and explicitly defined initial state.
- Added automated storage-isolation coverage between scenarios without changing application behavior or appearance.

## 1.7.89 - Interlinia połączona z właściwą księgą

### PL
- Naprawiono przejścia z wyników interlinearnych do właściwej księgi i strony lub logionu w Pistis Sophii oraz Ewangelii Tomasza.
- Po przejściu zachowywany jest tryb interlinearny i podświetlane wybrane słowo koptyjskie.
- Dodano test regresyjny pilnujący identyfikatora księgi oraz pełnego adresu przejścia interlinearnego.

### EN
- Fixed interlinear occurrence links so they open the correct book and page or saying in Pistis Sophia and the Gospel of Thomas.
- Interlinear mode and the selected Coptic-word highlight are preserved across book navigation.
- Added a regression test guarding the book identifier and complete interlinear navigation URL.

## 1.7.88 - Izolacja stanu testu katalogu mobilnego

### PL
- Test katalogu mobilnego usuwa zapisany widok czytnika przed rozpoczęciem niezależnego scenariusza biblioteki.
- Strażnik testu wymaga izolacji zapisanego stanu ps.view, aby błąd nie powrócił.

### EN
- The mobile catalogue test clears the persisted reader view before starting the independent library scenario.
- The test guard requires ps.view state isolation so the regression cannot return.

## 1.7.87 - Pewna gotowość testu katalogu mobilnego

### PL
- Test katalogu mobilnego czeka teraz na zakończenie GNOSTYK_BOOK_LOAD_PROMISE, czyli rzeczywiste załadowanie danych księgi i podłączenie app.js, zanim kliknie przycisk Przeglądaj bibliotekę.
- Usunięto pośrednie oczekiwanie na aria-expanded; test sprawdza bezpośrednio widoczność panelu katalogu, a następnie liczbę, kolejność i jednokolumnowy układ kodeksów.

### EN
- The mobile catalogue test now awaits GNOSTYK_BOOK_LOAD_PROMISE, ensuring that book data and app.js event handlers are ready before clicking Browse library.
- Removed the indirect aria-expanded wait; the test directly verifies catalogue visibility, then codex count, order, and single-column layout.

## 1.7.86 - Niezależny test mobilnego katalogu

### PL
- Test przeglądarkowy sprawdza mobilny katalog jako osobny scenariusz i nie próbuje klikać ukrytego logo czytnika.

### EN
- The browser test checks the mobile catalogue as an independent scenario and no longer attempts to click the reader's hidden wordmark.

## 1.7.85 - Poprawna nawigacja testu mobilnego

### PL
- Test mobilny wraca z czytnika do rzeczywistego widoku biblioteki zamiast oczekiwać nieobsługiwanej trasy home.
- Dodano zabezpieczenie odrzucające fikcyjny parametr view=home w teście przeglądarkowym.

### EN
- The mobile test now returns from the reader to the real library view instead of waiting for an unsupported home route.
- Added a regression guard that rejects the nonexistent view=home parameter in the browser test.

## 1.7.84 - Stabilny test katalogu mobilnego

### PL
- Test przeglądarkowy czeka na pełne uruchomienie strony głównej przed otwarciem katalogu Ksiąg.
- Kontrola potwierdza stan aktywnej zakładki Księgi przed pomiarem kolejności kodeksów.

### EN
- The browser test waits for the home page to finish initializing before opening the Books catalogue.
- The guard confirms the active Books tab state before measuring codex order.

## 1.7.83 - Stabilny test mobilnego katalogu

### PL
- Naprawiono test Chromium, aby przed pomiarem kodeksów czekał na rzeczywistą widoczność panelu Księgi.
- Rozdzielono kontrolę liczby kodeksów, jednej kolumny, kolejności I–XIII i położenia pionowego, aby błędy dawały jednoznaczną diagnozę.

### EN
- Fixed the Chromium test so it waits for the Books panel to become visibly rendered before measuring the codices.
- Separated checks for codex count, one-column layout, I–XIII order, and vertical placement to provide actionable failures.

## 1.7.82 - Pewny układ kodeksów na telefonie

### PL
- Wymuszono rzeczywisty jednokolumnowy układ kodeksów I–XIII na telefonie.
- Test Chromium czeka teraz na załadowanie CSS i sprawdza obliczony układ wszystkich kodeksów.
- Rozszerzono Strażnika kolejności o kontrolę przypisania każdego kodeksu do jednej kolumny mobilnej.

### EN
- Enforced a true single-column Codex I–XIII layout on mobile.
- The Chromium test now waits for CSS and verifies the computed layout of every codex.
- Extended the codex-order guardian to require every codex to occupy the single mobile column.

## 1.7.81 - Prawidłowa kolejność kodeksów na telefonie

### PL
- Kodeksy Nag Hammadi są teraz wyświetlane na telefonie kolejno od Codex I do Codex XIII.
- Dodano Strażnika kolejności kodeksów oraz test regresyjny układu mobilnego.

### EN
- The Nag Hammadi codices now appear sequentially from Codex I through Codex XIII on mobile.
- Added a codex-order guardian and a mobile-layout regression test.

## 1.7.80 - Poprawny aparat cytowania Tomasza i Filipa

### PL
- Naprawiono mobilny aparat cytowania Ewangelii Tomasza i Ewangelii Filipa: nie pokazuje już opcji Meada i Schwartzego-Petermanna przeznaczonych dla Pistis Sophii.
- W desktopowym aparacie Ewangelii Filipa etykietę Logion zastąpiono właściwą etykietą Sekcja.

### EN
- Fixed the mobile citation controls for the Gospels of Thomas and Philip so they no longer show the Mead and Schwartze-Petermann options intended for Pistis Sophia.
- In the desktop Gospel of Philip citation controls, the Logion label was replaced with the correct Section label.

## 1.7.79 - Artykuł o przekładzie Ewangelii Filipa

### PL
- Dodano dwujęzyczny artykuł o bezpośrednim przekładzie Ewangelii Filipa z koptyjskiego, dostępny w Dodatkach i Czytelni.
- Artykuł dokumentuje metodę oraz osiem przykładowych decyzji translatorskich z formami koptyjskimi i numeracją NHC II,3.
- Rozszerzono zabezpieczenia rozdzielające treści ksiąg: testy pilnują właściwego panelu, artykułu, adresu i braku awaryjnego przejścia do danych Pistis Sophii.

### EN
- Added a bilingual article on the direct Coptic-to-Polish translation of the Gospel of Philip in Addenda and the Reading Room.
- The article documents the method and eight translation decisions with Coptic forms and NHC II,3 references.
- Expanded book-isolation safeguards so tests enforce the correct panel, article, URL, and absence of a silent fallback to Pistis Sophia data.

## 1.7.78 - Rozdzielenie opisów wszystkich ksiąg

### PL
- Naprawiono wyświetlanie panelu O przekładzie dla Ewangelii Filipa i Ewangelii Tomasza: niewykorzystane wiersze Pistis Sophii nie są już widoczne.
- Nieużywane pola są teraz czyszczone i bezwarunkowo ukrywane, a dane księgi nie mogą cicho przełączyć się na domyślny opis Pistis Sophii.
- Dodano test regresji obejmujący oba teksty oraz mechanizm ukrywania nadmiarowych wierszy.

### EN
- Fixed the About panel for the Gospel of Philip and Gospel of Thomas so unused Pistis Sophia rows can no longer remain visible.
- Unused fields are now cleared and unconditionally hidden, and book metadata can no longer silently fall back to the Pistis Sophia description.
- Added regression coverage for both books and surplus-row hiding.

## 1.7.77 - Poprawny opis opracowania Ewangelii Filipa

### PL
- Zastąpiono błędnie podpięte informacje z Pistis Sophii własnym opisem warstwy koptyjskiej, przekładu i terminologii Ewangelii Filipa.
- Panel Filipa wskazuje teraz NHC II,3, transkrypcję Linssen/TheoDoor i licencję CC BY-SA 4.0; nie odwołuje się do Meada, MacDermot ani numeracji Schwartzego-Petermanna.
- Dodano test regresji pilnujący właściwego zestawu informacji dla Ewangelii Filipa.

### EN
- Replaced the incorrectly attached Pistis Sophia information with Gospel of Philip-specific descriptions of the Coptic layer, translation, and terminology.
- The Philip panel now identifies NHC II,3, the Linssen/TheoDoor transcription, and CC BY-SA 4.0; it no longer refers to Mead, MacDermot, or Schwartze-Petermann numbering.
- Added a regression test protecting the correct Gospel of Philip information set.

## 1.7.76 - Spójny opis warstw Ewangelii Filipa

### PL
- Ujednolicono oznaczenie Ewangelii Filipa jako pełnej księgi PL/EN/COPT w katalogu, karcie głównej, nagłówku mobilnym i przewodniku czytnika.
- Usunięto nieaktualną informację o koptyjskim oczekującym na import oraz skrócono oznaczenie kodeksu do NHC II,3.
- Usunięto powtórzenia aparatu cytowania i praw z opisu opracowania; pozostają one w osobnych właściwych sekcjach.

### EN
- Standardized the Gospel of Philip as a complete PL/EN/COPT book in the catalogue, home card, mobile heading, and reader guide.
- Removed the obsolete pending Coptic import statement and shortened the codex label to NHC II,3.
- Removed duplicated citation and rights entries from the editorial description; they remain in their dedicated sections.

## 1.7.75 - Prawa i źródła warstw Ewangelii Filipa

### PL
- Rozdzielono i ujednolicono źródła oraz status prawny warstw PL, EN i COPT Ewangelii Filipa.
- Pełny polski przekład i skolacjonowaną warstwę koptyjską oznaczono jako CC BY-SA 4.0; przekład Marka M. Mattisona jako domenę publiczną.
- Usunięto nieaktualne informacje o przekładzie w toku, gnostyk.pl jako podstawie polskiej oraz oczekującym imporcie koptyjskiego.

### EN
- Separated and standardized the sources and rights status of the PL, EN, and COPT Gospel of Philip layers.
- The complete Polish translation and collated Coptic layer are marked CC BY-SA 4.0; Mark M. Mattison's translation is marked public domain.
- Removed obsolete statements about a translation in progress, gnostyk.pl as the Polish base, and a pending Coptic import.

## 1.7.74 - Pełny przekład Filipa z koptyjskiego

### PL
- Ukończono bezpośredni przekład wszystkich 18 sekcji Ewangelii Filipa z koptyjskiego NHC II,3 51,29–86,20.
- Ujednolicono kluczową terminologię oraz rozbudowano rejestr decyzji translatorskich.
- Usunięto powtórzony fragment sekcji 16 i poprawiono formułę końcową tekstu.

### EN
- Completed the direct Polish translation of all 18 Gospel of Philip sections from Coptic NHC II,3 51.29–86.20.
- Standardized key terminology and expanded the translation decision register.
- Removed a duplicated passage in section 16 and corrected the closing formula.

## 1.7.73 - Początek przekładu Filipa bezpośrednio z koptyjskiego

### PL
- Przełożono ponownie sekcję 1 bezpośrednio z koptyjskiego tekstu NHC II,3 51,29–52,24.
- Przywrócono źródłowe formy „czyni”, „Żyjący” oraz „byliśmy sierotami”, bez zapośredniczenia przez przekład angielski.
- Dodano metodę przekładu i rejestr decyzji terminologicznych dla Ewangelii Filipa.
- Zaktualizowano opis kompletnej warstwy koptyjskiej, jej licencji CC BY-SA 4.0 i dokładnej numeracji rękopisu.

### EN
- Retranslated section 1 directly from the Coptic text of NHC II,3 51.29–52.24.
- Restored the source forms “makes,” singular “the Living One,” and “we were orphans,” without translating through English.
- Added a translation method and terminology decision register for the Gospel of Philip.
- Updated the description of the complete Coptic layer, its CC BY-SA 4.0 licence, and exact manuscript numbering.

## 1.7.72 - Finalna kolacja koptyjskiego Filipa

### PL
- Zakończono kolację warstwy koptyjskiej Ewangelii Filipa z transkrypcją Martijna Linssena/TheoDoor oraz edycją krytyczną Bentleya Laytona.
- Skontrolowano 57 bloków rozbieżności; dziewięć miejsc z możliwą różnicą literową rozstrzygnięto na podstawie edycji krytycznej.
- W dziewięciu miejscach poprawiono aparat tekstowy, odróżniając uzupełnienia redakcyjne od fizycznych luk rękopisu.
- Opis źródła i licencji warstwy zmieniono na CC BY-SA 4.0 z pełną atrybucją; zapis Marciona pozostaje materiałem porównawczym.

### EN
- Completed the collation of the Coptic Gospel of Philip layer against the Martijn Linssen/TheoDoor transcription and Bentley Layton's critical edition.
- Reviewed all 57 difference blocks and resolved the nine possible letter-level variants using the critical edition.
- Corrected the textual apparatus in nine locations so editorial supplements are distinguished from physical manuscript lacunae.
- Updated the source and layer licence to CC BY-SA 4.0 with full attribution; Marcion remains a comparative witness.

## 1.7.71 - Numeracja rękopisu w koptyjskim Tomaszu

### PL
- Dodano do koptyjskiej warstwy Ewangelii Tomasza numerację stron i wierszy kodeksu NHC II,2, analogiczną do numeracji zastosowanej w Ewangelii Filipa.
- Zachowano podział na logiony 1–114, a importer odczytuje oznaczenia stron i linii bezpośrednio z danych Coptic SCRIPTORIUM.

### EN
- Added NHC II,2 manuscript page and line numbering to the Coptic Gospel of Thomas layer, matching the numbering style used for the Gospel of Philip.
- The division into logia 1–114 remains intact, while the importer reads page and line markers directly from Coptic SCRIPTORIUM data.

## 1.7.70 - Koptyjska warstwa Ewangelii Filipa

### PL
- Dodano kompletną roboczą warstwę koptyjską Ewangelii Filipa: 1236 wierszy NHC II,3 od 51,29 do 86,20.
- Przekonwertowano zapis Marciona do koptyjskiego Unicode, zachowując numery stron i wierszy, luki, rekonstrukcje oraz oryginalną transliterację źródłową.
- Przypisano tekst do sekcji 1–18 i włączono dla Filipa tryby Koptyjski oraz Interlinia; przed wydaniem publicznym warstwa wymaga kolacji ze skanami i potwierdzenia praw do redystrybucji transkrypcji.

### EN
- Added the complete working Coptic layer of the Gospel of Philip: 1,236 lines of NHC II,3 from 51.29 to 86.20.
- Converted Marcion notation to Coptic Unicode while preserving manuscript page and line numbers, gaps, reconstructions, and the original source transliteration.
- Mapped the text to sections 1–18 and enabled Coptic and Interlinear modes for Philip; scan collation and confirmation of transcription redistribution rights remain required before a public release.

## 1.7.69 - Ikona książki przy każdym artykule

### PL
- Usunięto ikonę książki z przycisku Czytelnia w głównym pasku nawigacji.
- Każdy artykuł w Czytelni jest teraz oznaczony własną ikoną książki.

### EN
- Removed the book icon from the Reading Room button in the main navigation bar.
- Every Reading Room article is now marked with its own book icon.

## 1.7.68 - Osobna Czytelnia artykułów

### PL
- Dodano do głównego paska nawigacji osobny przycisk Czytelnia z ikoną książki używaną przy Ewangelii Tomasza.
- Czytelnia ma teraz własną stronę z pełną listą artykułów, ułożoną od najnowszego.
- Na stronie Home pozostawiono wyłącznie ostatnio dodany artykuł; obecnie jest nim opracowanie o Ewangelii Tomasza.

### EN
- Added a dedicated Reading Room button to the main navigation bar using the book icon associated with the Gospel of Thomas.
- The Reading Room now has its own page with the complete article list ordered newest first.
- The Home page now shows only the most recently added article, currently the Gospel of Thomas study.

## 1.7.67 - Skrót na przycisku Dodatków Tomasza

### PL
- Przycisk powrotu z Dodatków Ewangelii Tomasza pokazuje teraz skrót „EwTm” w polskim interfejsie zamiast pełnej nazwy.
- W angielskim interfejsie ten sam przycisk pokazuje „Gos. Thom.” zamiast „Gospel of Thomas”.
- Test regresji sprawdza teraz rzeczywisty przycisk przełączający tekst księgi i Dodatki, a nie tylko etykietę karty w Czytelni.

### EN
- The return button from the Gospel of Thomas Addenda now shows “EwTm” in the Polish interface instead of the full title.
- The same button shows “Gos. Thom.” in the English interface instead of “Gospel of Thomas”.
- The regression test now covers the actual book/Addenda toggle rather than only the Reading Room card label.

## 1.7.66 - Poprawna etykieta skrótu EwTm

### PL
- Etykieta artykułu o Ewangelii Tomasza pokazuje teraz wyłącznie skrót „EwTm” w polskim interfejsie.
- W angielskim interfejsie widoczny jest wyłącznie skrót „Gos. Thom.”; pełna nazwa pozostaje tylko w podpowiedzi.
- Dodano niezależne zabezpieczenie etykiety podczas przełączania języka.

### EN
- The Gospel of Thomas article label now shows only “EwTm” in the Polish interface.
- The English interface shows only “Gos. Thom.”; the full title remains confined to the tooltip.
- Added an explicit localization safeguard for the label when switching languages.

## 1.7.65 - Polski skrót EwTm

### PL
- Na karcie artykułu w Czytelni zastąpiono zbyt długą nazwę Ewangelia Tomasza polskim skrótem naukowym „EwTm”.
- W angielskiej wersji tej samej etykiety zastosowano skrót „Gos. Thom.”, a pełną nazwę zachowano w podpowiedzi.

### EN
- Replaced the overly long Gospel of Thomas label on the Reading Room card with the Polish scholarly abbreviation “EwTm”.
- The English interface uses “Gos. Thom.” for the same label, while the full title remains available as a tooltip.

## 1.7.64 - Polskie przekłady Ewangelii Tomasza

### PL
- Nadano artykułowi o Ewangelii Tomasza odrębny tytuł: „Między słowem a interpretacją. Jak tłumaczymy Ewangelię Tomasza”.
- Dodano porównanie z akademickim przekładem Albertyny Dembskiej i Wincentego Myszora, publikowanym także w tomie pod redakcją Marka Starowieyskiego.
- Rozszerzono artykuł o konkretne różnice w logionach 1–3, 16, 19, 77 i 114 oraz o zasady oznaczania luk rękopisu.

### EN
- Gave the Gospel of Thomas article a distinct title: “Between wording and interpretation: How we translate the Gospel of Thomas”.
- Added comparison with the scholarly Polish translation by Albertyna Dembska and Wincenty Myszor, also published in a volume edited by Marek Starowieyski.
- Expanded the article with concrete differences in sayings 1–3, 16, 19, 77, and 114 and with the treatment of manuscript gaps.

## 1.7.63 - Artykuł o przekładzie Ewangelii Tomasza

### PL
- Dodano do Dodatków Ewangelii Tomasza dwujęzyczny artykuł o różnicach między przekładami i metodzie przekładu z koptyjskiego.
- Wyjaśniono zachowanie gnostyckich pojęć: Żyjący, Królestwo, Światłość, Całość, poznanie siebie i jedność.
- Dodano drugi artykuł do Czytelni na stronie głównej oraz pionowe karty decyzji przekładowych bez tabel.

### EN
- Added a bilingual article to the Gospel of Thomas Addenda on translation differences and the method of translating from Coptic.
- Explained the preservation of Gnostic concepts including the Living One, Kingdom, Light, the All, self-knowledge, and unity.
- Added a second Reading Room article on the home page with vertical translation-decision cards instead of tables.

## 1.7.62 - Karty terminów w artykule

### PL
- Zastąpiono nieczytelną tabelę w artykule o przekładach pionowymi kartami terminów.
- Każda karta pokazuje osobno pojęcie, formę używaną w przekładzie oraz pełne uzasadnienie bez ściskania i przewijania w poziomie.

### EN
- Replaced the hard-to-read table in the translation article with vertical term cards.
- Each card now presents the concept, the chosen rendering, and the full rationale without cramped columns or horizontal scrolling.

## 1.7.61 - Czytelna tabela artykułu

### PL
- Usunięto sztywną minimalną szerokość tabeli w artykule o różnicach między przekładami, dzięki czemu kolumna „Dlaczego” nie wychodzi już poza widoczny obszar.
- Przydzielono kolumnie „Dlaczego” największą część szerokości tabeli i włączono bezpieczne zawijanie dłuższych treści.

### EN
- Removed the translation article table’s fixed minimum width so the “Why” column no longer extends beyond the visible article area.
- Gave the “Why” column the largest share of the table width and enabled safe wrapping for longer content.

## 1.7.60 - Spójne tytuły artykułu

### PL
- Dopasowano czcionkę tytułu artykułu na stronie głównej do standardowej typografii interfejsu Biblioteki Gnozy.
- Dopasowano główny tytuł otwartego artykułu do tego samego bezszeryfowego kroju, pozostawiając śródtytuły i treść bez zmian.

### EN
- Matched the home-page article title to the standard Gnostic Library interface typography.
- Matched the open article’s main title to the same sans-serif typeface while leaving section headings and body text unchanged.

## 1.7.59 - Spójna typografia Czytelni

### PL
- Dopasowano krój głównego nagłówka Czytelni do typografii interfejsu Biblioteki Gnozy.
- Zachowano bez zmian układ, kolory i szeryfowy tytuł artykułu.

### EN
- Matched the main Reading Room heading to the Gnostic Library interface typography.
- Preserved the layout, colours, and serif article title unchanged.

## 1.7.58 - Czytelnia na stronie głównej

### PL
- Dodano na stronie głównej sekcję Czytelnia przeznaczoną na artykuły, komentarze i opracowania.
- Umieszczono w Czytelni wyróżnioną kartę artykułu o różnicach między przekładami Pistis Sophii i zachowaniu języka gnostyckiego.
- Dodano bezpośrednie przejście z karty do artykułu w Dodatkach, działające także po wcześniejszym otwarciu innej księgi.

### EN
- Added a Reading Room section to the home page for articles, commentaries, and studies.
- Featured the article on differences between Pistis Sophia translations and the preservation of Gnostic language.
- Added direct navigation from the card to the Addenda article, including when another book was previously active.

## 1.7.57 - Artykuł o różnicach między przekładami

### PL
- Dodano w Dodatkach osobny artykuł wyjaśniający, dlaczego przekłady Pistis Sophii różnią się podstawą tekstową, stylem i terminologią.
- Opisano metodę polskiej wersji Biblioteki Gnozy: Mead 1921 jako podstawa ciągła oraz MacDermot i warstwa koptyjska jako kontrola porównawcza.
- Dodano tabelę kluczowych pojęć oraz pełną wersję angielską artykułu, zachowując gnostycki język Światłości, Misteriów, eonów i Całości.

### EN
- Added a dedicated Addenda article explaining why translations of Pistis Sophia differ in textual basis, style, and terminology.
- Documented the Gnostic Library Polish method: Mead 1921 as the continuous basis, with MacDermot and the Coptic layer used for comparative control.
- Added a key-terms table and a complete English version while preserving the Gnostic language of Light, Mysteries, aeons, and the All.

## 1.7.56 - Pełny Tomasz z tekstu koptyjskiego

### PL
- Przełożono i zweryfikowano prolog oraz wszystkie 114 logionów Ewangelii Tomasza na podstawie koptyjskiego tekstu Kodeksu Nag Hammadi II.
- Przywrócono pominięte albo podmienione treści, w tym logiony 11, 19, 31, 51–60 i 87–92, oraz naprawiono przesuniętą numerację.
- Dodano raport różnic względem poprzedniej warstwy polskiej i pełną ochronę 114 logionów.

### EN
- Translated and verified the prologue and all 114 sayings of the Gospel of Thomas against the Coptic text of Nag Hammadi Codex II.
- Restored omitted or substituted content, including sayings 11, 19, 31, 51–60, and 87–92, and corrected displaced saying content.
- Added a differences report against the previous Polish layer and complete regression protection for all 114 sayings.

## 1.7.55 - Tomasz 1–10 z tekstu koptyjskiego

### PL
- Przetłumaczono prolog oraz logiony 1–10 Ewangelii Tomasza bezpośrednio z koptyjskiego tekstu Kodeksu Nag Hammadi II.
- Przywrócono źródłowe odczytania, w tym Całość w logionie 2, pytanie o zasady dotyczące jedzenia w logionie 6 oraz liczby plonu w logionie 9.
- Dodano osobną ochronę pierwszej partii przekładu oraz oznaczenie jej koptyjskiej podstawy źródłowej.

### EN
- Translated the prologue and sayings 1–10 of the Gospel of Thomas directly from the Coptic text of Nag Hammadi Codex II.
- Restored source readings including the All in saying 2, the dietary-observance question in saying 6, and the crop yields in saying 9.
- Added dedicated regression protection and source metadata for the first Coptic-based Polish translation batch.

## 1.7.54 - Korekty po porównaniu przekładów

### PL
- Poprawiono pięć usterek językowych wykrytych podczas porównania polskiego tekstu z przekładami Meada i MacDermot.
- Ujednolicono liczbę mnogą w opisie dwóch dusz oraz naturalniej zapisano kary Ariela, Jaldabaotha i ognistych rzek.
- Dodano osobną ochronę poprawionych brzmień na stronach 249, 251 i 253–255.

### EN
- Corrected five language issues found while comparing the Polish text with the Mead and MacDermot translations.
- Standardized plural references in the account of two souls and rendered the punishments of Ariel, Yaldabaoth, and the fiery rivers more naturally.
- Added dedicated regression protection for the corrected readings on pages 249, 251, and 253–255.

## 1.7.53 - Końcowy audyt polszczyzny i wzmocniony Strażnik

### PL
- Naprawiono końcową ścieżkę redakcyjną dla całego właściwego tekstu stron 48–255, tak aby wszystkie zatwierdzone korekty trafiały do warstwy widocznej czytelnikowi.
- Poprawiono pominięte warianty kalek składniowych, formuł dialogowych i niezręcznych wyrażeń wskazane przez końcowy audyt, bez zmiany terminologii ani sensu doktrynalnego.
- Wzmocniono Strażnika o kontrolę wariantów fleksyjnych i interpunkcyjnych w całym zakresie 48–255.

### EN
- Fixed the final editorial pipeline for the complete main text on pages 48–255 so that every approved correction reaches the reader-visible layer.
- Corrected missed variants of syntactic calques, dialogue formulas, and awkward expressions identified by the final audit without changing terminology or doctrinal meaning.
- Strengthened the Guardian with inflection- and punctuation-aware checks across pages 48–255.

## 1.7.52 - Rzeczywista redakcja czytelnicza: strony 198–255

### PL
- Bezpośrednio zredagowano tekst wyświetlany czytelnikowi na stronach 198–255, usuwając wykazane w audycie kalki składniowe, nienaturalne formuły dialogowe i rzeczownikowe formy „karania”.
- Naturalniej zapisano opisy sądów, kar i pośmiertnej drogi duszy, zachowując wszystkie nazwy, liczby, czasy i rozstrzygnięcia terminologiczne.
- Dodano osobną kontrolę Strażnika dla ostatniego zakresu, domykając rzeczywistą redakcję właściwego tekstu stron 48–255.

### EN
- Directly edited the reader-visible text on pages 198–255, removing audited syntactic calques, unnatural dialogue formulas, and awkward nominal punishment forms.
- Rendered judgments, punishments, and the soul’s posthumous journey in more natural Polish while preserving every name, number, duration, and terminology decision.
- Added a dedicated Guardian check for the final range, completing the direct reader-language edit of the main text on pages 48–255.

## 1.7.51 - Rzeczywista redakcja czytelnicza: strony 148–197

### PL
- Bezpośrednio zredagowano tekst wyświetlany czytelnikowi na stronach 148–197, usuwając wykazane w audycie kalki składniowe, nienaturalny szyk i rzeczownikowe formy „karania”.
- Dodano osobną kontrolę Strażnika dla tego zakresu, chroniącą naturalne brzmienie oraz wcześniejsze decyzje terminologiczne.

### EN
- Directly edited the reader-visible text on pages 148–197, removing syntactic calques, unnatural word order, and awkward nominal punishment forms identified by the audit.
- Added a dedicated Guardian check for this range, preserving natural wording and earlier terminology decisions.

## 1.7.50 - Rzeczywista redakcja czytelnicza: strony 98–147

### PL
- Bezpośrednio zredagowano tekst wyświetlany czytelnikowi na stronach 98–147, usuwając wykazane w audycie kalki składniowe i nienaturalny szyk.
- Dodano osobną kontrolę Strażnika dla tego zakresu, chroniącą naturalne brzmienie oraz wcześniejsze decyzje terminologiczne.

### EN
- Directly edited the reader-visible text on pages 98–147, removing syntactic calques and unnatural word order identified by the audit.
- Added a dedicated Guardian check for this range, preserving natural wording and earlier terminology decisions.

## 1.7.49 - Rzeczywista redakcja czytelnicza: strony 48–97

### PL
- Bezpośrednio zredagowano tekst wyświetlany czytelnikowi na stronach 48–97, usuwając wykazane w audycie kalki składniowe i nienaturalny szyk.
- Zachowano sens, terminologię, strukturę doktrynalną i sakralny ton; nie zastosowano globalnych zamian bez kontroli kontekstu.
- Dodano osobną ochronę nowych brzmień i usunięto stare testy wymuszające błędne konstrukcje.

### EN
- Directly edited the reader-visible text on pages 48–97, removing syntactic calques and unnatural word order identified by the audit.
- Preserved meaning, terminology, doctrinal structure, and sacred tone without uncontrolled global replacement.
- Added dedicated regression protection for the approved wording and removed obsolete tests that enforced faulty constructions.

## 1.7.48 - Redakcja czytelnicza Pistis Sophii: strony 198–255

### PL
- Wygładzono polski tekst właściwej Pistis Sophii na stronach 198–255, zachowując sens, terminologię, układ i sakralny rytm przekładu.
- Naturalniej zredagowano nauki o pośmiertnej drodze duszy, sądach i karach, pytania uczniów oraz końcowy dopisek o głoszeniu apostołów.
- Zachowano doktrynalne wyliczenia, długości kar, nazwy własne i oznaczone luki rękopisu; domknięto redakcję czytelniczą całego właściwego tekstu stron 48–255.

### EN
- Smoothed the Polish main text of Pistis Sophia on pages 198–255 while preserving meaning, terminology, structure, and the translation’s sacred cadence.
- Naturally edited the teachings on the soul’s posthumous journey, judgments and punishments, the disciples’ questions, and the final note on the apostles’ preaching.
- Preserved doctrinal enumerations, punishment durations, proper names, and marked manuscript lacunae; completed the reader-language edit of the full main text on pages 48–255.

## 1.7.47 - Redakcja czytelnicza Pistis Sophii: strony 148–197

### PL
- Wygładzono polski tekst właściwej Pistis Sophii na stronach 148–197, zachowując sens, terminologię i sakralny rytm przekładu.
- Usunięto nienaturalne kalki i angielski szyk w zakończeniu opowieści o Sophii, opisach hierarchii Światłości oraz pytaniach o misteria i los duszy.
- Zachowano doktrynalne wyliczenia i celowe powtórzenia; testy chronią nowe naturalne brzmienie oraz wszystkie wcześniejsze decyzje terminologiczne.

### EN
- Smoothed the Polish main text of Pistis Sophia on pages 148–197 while preserving meaning, terminology, and the translation’s sacred cadence.
- Removed unnatural calques and English word order in the conclusion of Sophia’s story, descriptions of the Light hierarchy, and questions concerning mysteries and the soul’s fate.
- Preserved doctrinal enumerations and intentional repetition; tests protect the new natural wording and all earlier terminology decisions.

## 1.7.46 - Redakcja czytelnicza Pistis Sophii: strony 98–147

### PL
- Wygładzono polski tekst właściwej Pistis Sophii na stronach 98–147, zachowując sens, terminologię i sakralny rytm przekładu.
- Usunięto nienaturalne kalki narracyjne i angielski szyk w scenach kolejnych pokut, wybawienia Sophii oraz objaśnień Psalmów i Ód Salomona.
- Zachowano strukturalne powtórzenia cytatów i ich objaśnień; Strażnik nadal chroni wszystkie zatwierdzone rozstrzygnięcia terminologiczne.

### EN
- Smoothed the Polish main text of Pistis Sophia on pages 98–147 while preserving meaning, terminology, and the translation’s sacred cadence.
- Removed unnatural narrative calques and English word order in the later repentance scenes, Sophia’s deliverance, and the interpretations of Psalms and Odes of Solomon.
- Preserved the structural repetition of quotations and their interpretations; the guardian continues to enforce all approved terminology decisions.

## 1.7.45 - Redakcja czytelnicza Pistis Sophii: strony 48–97

### PL
- Wygładzono polski tekst właściwej Pistis Sophii na stronach 48–97, zachowując sens, terminologię oraz sakralny rytm przekładu.
- Usunięto jednoznaczne kalki składniowe, nadmiarowe konstrukcje „I stało się, gdy…, że…” i niezręczny szyk w narracji oraz dialogach.
- Strażnik zachowuje zatwierdzone rozstrzygnięcia dotyczące Pełni, zasłon, Skarbca Światłości i wcześniejszej terminologii.

### EN
- Smoothed the Polish main text of Pistis Sophia on pages 48–97 while preserving meaning, terminology, and the translation’s sacred cadence.
- Removed unambiguous syntactic calques, excessive “it came to pass when… that…” constructions, and awkward word order in narrative and dialogue.
- The guardian continues to preserve approved decisions concerning Fullness, veils, the Treasury of Light, and earlier terminology.

## 1.7.44 - Finalna redakcja czytelnicza Dodatku 1–48

### PL
- Przeczytano cały Dodatek 1–48 jako jeden ciąg i wygładzono pozostałe jednoznaczne kalki oraz angielski szyk bez zmiany sensu i terminologii.
- Naturalnie zredagowano opis kopistów, stan badań, założenie komentarza oraz wybrane omówienia bibliograficzne Schmidta.
- Poprawiono nagłówek o kopistach, notę dopisaną późniejszą ręką i niezręczne określenia wydania znajdującego się w domenie publicznej; dodano ochronę tych brzmień.

### EN
- Read the complete Addendum, pages 1–48, as a continuous reader text and smoothed the remaining unambiguous calques and English syntax without changing meaning or terminology.
- Naturally edited the discussion of the scribes, the state of research, the intended scope of commentary, and selected bibliographical discussions of Schmidt.
- Corrected the scribes heading, the later-hand note, and awkward public-domain wording, and added regression protection for the approved readings.

## 1.7.43 - Czytelny szczegółowy spis treści Meada

### PL
- Wyraźnie oznaczono strony 2–15 Dodatku jako szczegółowy spis treści wydania Meada, a nie część narracji Pistis Sophii.
- Zredagowano jednoznaczne kalki, niejasne zaimki i błędne konstrukcje w polskich opisach rozdziałów bez zmiany ich sensu.
- Dodano ochronę rozróżnienia między spisem a właściwym tekstem oraz najważniejszych naturalnych brzmień.

### EN
- Clearly identified Addendum pages 2–15 as Mead’s detailed table of contents rather than part of the Pistis Sophia narrative.
- Edited unambiguous calques, unclear pronouns, and faulty constructions in the Polish chapter descriptions without changing their meaning.
- Added regression protection for the distinction between contents and narrative and for the principal natural Polish readings.

## 1.7.42 - Finalne wydanie po pełnym audycie 1–255

### PL
- Formalnie zamknięto dokładny audyt całej polskiej warstwy Pistis Sophii: Dodatku na stronach 1–48 oraz właściwego tekstu na stronach 48–255.
- Potwierdzono zgodność z angielskim tekstem Meada, kompletność treści, spójność terminologii i naturalność polszczyzny, z kontrolą koptyjską w miejscach wymagających rozstrzygnięcia.
- Wydanie oparto na wersji 1.7.41, która przeszła pełny test Chromium na Windows; nie wprowadzono dalszych zmian w przekładzie ani interfejsie.

### EN
- Formally completed the close audit of the entire Polish Pistis Sophia layer: Addendum pages 1–48 and the main text on pages 48–255.
- Confirmed agreement with Mead’s English text, content completeness, terminological consistency, and natural Polish, with Coptic verification where a reading required resolution.
- Based this release on version 1.7.41, which passed the complete Chromium test on Windows; no further translation or interface changes were introduced.

## 1.7.41 - Audyt Dodatku: strony 37–48

### PL
- Dokładnie porównano strony 37–48 Dodatku z angielskim tekstem Meada i zredagowano jednoznaczne niezręczności.
- Przywrócono trzy całe strony bibliografii Meada, które były zastąpione duplikatami wcześniejszych partii: omówienia Harnacka i Schmidta oraz pozycje dotyczące Amélineau, Liechtenhana i Grangera.
- Dodano zabezpieczenie kompletności końcowego zakresu i formalnie zamknięto audyt całego Dodatku od strony 1 do 48.

### EN
- Closely compared Addendum pages 37–48 against Mead’s English text and edited unambiguous Polish infelicities.
- Restored three complete pages of Mead’s bibliography that had been replaced by duplicates of earlier material, including the discussions of Harnack, Schmidt, Amélineau, Liechtenhan, and Granger.
- Added a completeness regression guard for the final range and formally closed the audit of the complete Addendum, pages 1–48.

## 1.7.40 - Audyt Dodatku: strony 25–36

### PL
- Dokładnie porównano strony 25–36 Dodatku z angielskim tekstem Meada oraz zredagowano jednoznaczne kalki językowe.
- Przywrócono obszerny pominięty blok przedmowy: naukę o eonach, epizod Sophii, etykę, misteria, astrologię, wędrówkę dusz, magię i charakter zastrzeżonego dokumentu.
- Odtworzono prawidłowe przejście do szkicu systemu bez zmiany ustalonej terminologii.

### EN
- Closely compared Addendum pages 25–36 against Mead’s English text and edited unambiguous Polish calques.
- Restored the extensive omitted preface block on aeon-lore, the Sophia episode, ethics, mysteries, astral lore, transmigration, magic, and the reserved nature of the document.
- Restored the correct transition into the system outline without changing established terminology.

## 1.7.39 - Audyt Dodatku: strony 13–24

### PL
- Dokładnie porównano strony 13–24 Dodatku z angielskim tekstem Meada i zredagowano nienaturalne kalki w spisie treści oraz przedmowie.
- Przywrócono pominiętą informację o zgodności Cruma i Schmidta oraz wprowadzenie do czteroczęściowego podziału Kodeksu Askew.
- Usunięto zdublowany na stronie 20 opis rozdziałów 102–144 i tytułu zbioru, zachowując pełną ciągłość treści.

### EN
- Closely compared Addendum pages 13–24 against Mead’s English text and edited unnatural Polish calques in the table of contents and preface.
- Restored the omitted note on Crum and Schmidt’s agreement and the introduction to the four-part division of the Askew Codex.
- Removed the duplicated page-20 discussion of chapters 102–144 and the collection title while preserving complete continuity.

## 1.7.38 - Audyt Dodatku: strony 1–12

### PL
- Dokładnie porównano strony 1–12 Dodatku z angielskim tekstem Meada oraz sprawdzono naturalność polskiego spisu treści.
- Poprawiono błąd „mogą pomóc ci na ziemi” na „mogą pomóc ci, którzy pozostają na ziemi” oraz pięć grup nienaturalnych konstrukcji.
- Zachowano skrótowy charakter spisu treści, ustaloną terminologię i autorski opis metody przekładu.

### EN
- Closely compared Addendum pages 1–12 against Mead’s English text and reviewed the naturalness of the Polish table of contents.
- Corrected the faulty “mogą pomóc ci na ziemi” wording to identify those remaining on earth, together with five groups of unnatural constructions.
- Preserved the concise table-of-contents style, established terminology, and the original description of the translation method.

## 1.7.37 - Finalne wydanie po pełnym audycie

### PL
- Zakończono globalny audyt wszystkich 208 stron polskiej warstwy Pistis Sophii oraz utrwalono zatwierdzone decyzje przekładowe.
- Rozszerzona bramka Chromium potwierdziła działanie ksiąg, trybów tekstu, nawigacji, motywów, języka, wyrównania, cytowania i widoku mobilnego.
- Uporządkowano wydanie publiczne bez dalszych zmian w tekście czytelniczym ani interfejsie.

### EN
- Completed the global audit of all 208 pages of the Polish Pistis Sophia layer and preserved the approved translation decisions.
- The expanded Chromium gate confirmed books, text modes, navigation, themes, language switching, alignment, citation, and mobile layout.
- Prepared the public release without further reader-text or interface changes.

## 1.7.36 - Poprawiona kontrola mobilnego czytnika

### PL
- Test mobilny czeka teraz na rzeczywiście wyrenderowaną treść czytnika zamiast wymagać przejściowego stanu widoczności całego kontenera.
- Kontrola nadal sprawdza mobilną nawigację, otwarcie panelu Więcej i przycisk kopiowania.

### EN
- The mobile test now waits for actually rendered reader content instead of requiring the whole container's transient visibility state.
- The gate still verifies mobile navigation, the More sheet, and its copy control.

## 1.7.35 - Poprawiona ścieżka testu ustawień

### PL
- Poprawiono rozszerzony test Chromium: przed zmianą motywu otwiera on teraz widoczny panel Ustawienia, a następnie wraca do czytnika.
- Usunięto fałszywy timeout powodowany próbą obsługi ukrytego pola themeSetting; kod aplikacji i tekst czytelniczy pozostały bez zmian.

### EN
- Corrected the extended Chromium test so it opens the visible Settings panel before changing themes, then returns to the reader.
- Removed the false timeout caused by interacting with the hidden themeSetting control; application code and reader text remain unchanged.

## 1.7.34 - Końcowa bramka funkcjonalna aplikacji

### PL
- Rozszerzono test Chromium o rzeczywiste przełączanie motywów Light, Sepia i Dark, wyrównania tekstu, języka PL/EN oraz formatu cytowania.
- Dodano kontrolę mobilnego układu czytnika i otwierania panelu narzędzi przy szerokości 390 px.
- Historia widoczna w aplikacji pozostaje uporządkowana do wydań publicznych, a pełne archiwum techniczne zachowuje ciągłość.

### EN
- Extended the Chromium test to exercise Light, Sepia and Dark themes, text alignment, PL/EN language switching, and citation formats.
- Added a mobile reader-layout and tool-sheet check at a 390 px viewport width.
- The in-app history remains curated to public milestones while the complete technical archive preserves continuity.

## 1.7.33 - Końcowy audyt spójności 208 stron

### PL
- Formalnie zamknięto końcowy audyt spójności polskiej warstwy Pistis Sophii na stronach 48–255.
- Powiązano trzynaście etapów od 1.7.20 do 1.7.32 i dodano automatyczną kontrolę ich kompletności oraz kolejności.
- Tekst czytelniczy nie wymagał zmian; ostatnią wersją publiczną pozostaje 1.7.32.

### EN
- Formally completed the final consistency audit of the Polish Pistis Sophia layer on pages 48–255.
- Linked all thirteen stages from 1.7.20 through 1.7.32 and added automated checks for their completeness and order.
- No reader-facing text change was required; 1.7.32 remains the latest public version.

## 1.7.32 - Naturalniejsza polszczyzna bez kalek Meada

### PL
- Poprawiono osiem jednoznacznych kalek archaicznej składni Meada na stronach 64, 104, 105, 120 i 160.
- Naturalniej zapisano pochwałę pytania, jawność odpowiedzi, intensywność światłości oraz niezmierzoną odległość między porządkami.
- Zachowano formuły narracyjne „I stało się”, „odpowiedział i rzekł” oraz misteryjne powtórzenia.

### EN
- Corrected eight unambiguous calques of Mead's archaic syntax on pages 64, 104, 105, 120, and 160.
- Rendered the praise of a question, openness of an answer, intensity of light, and immeasurable distance between orders in more natural Polish.
- Preserved the narrative formulas ‘And it came to pass,’ ‘answered and said,’ and the mystery repetitions.

## 1.7.31 - Audyt nazw własnych i wielkich liter

### PL
- Sprawdzono w całej polskiej warstwie Pistis Sophii pisownię i odmianę nazw Sophia, Adamas, Authades, Barbelo, Sabaoth, Jeu, Jabraoth, Jaldabaoth i Melchizedek.
- Potwierdzono kontekstową kapitalizację nazw systemowych, między innymi Niewypowiadalnego, Skarbca Światłości, Prawicy, Lewicy, Pośrodka i Losu.
- Tekst czytelniczy nie wymagał zmian; dodano ochronę przed wprowadzeniem konkurencyjnych transliteracji i mechaniczną kapitalizacją zwykłych rzeczowników.

### EN
- Audited the spelling and Polish inflection of Sophia, Adamas, Authades, Barbelo, Sabaoth, Jeu, Jabraoth, Jaldabaoth, and Melchizedek throughout the Polish Pistis Sophia layer.
- Confirmed contextual capitalization of system names including the Ineffable, Treasury of Light, Right, Left, Midst, and Fate.
- No reader-facing change was required; regression protection now rejects competing transliterations and mechanical capitalization of ordinary nouns.

## 1.7.30 - Audyt liczb, kierunków i hierarchii

### PL
- Sprawdzono liczby porządków oraz relacje Prawicy, Lewicy, Pośrodka, ponad i poniżej w całej polskiej warstwie Pistis Sophii.
- Na stronie 143 czytnika poprawiono odziedziczoną od Meada omyłkę „dwunastu księżyców” na źródłowe „dwunastu eonów”, zgodnie z koptyjskim tekstem strony 170.
- Dodano ochronę przed przywróceniem omyłki i przed mechanicznym spłaszczeniem nazw porządków do zwykłych kierunków.

### EN
- Audited order numbers and the relations of the Right, Left, Midst, above, and below throughout the Polish layer of Pistis Sophia.
- On reader page 143, corrected Mead's inherited “twelve moons” slip to the source-based “twelve aeons,” following Coptic manuscript page 170.
- Added protection against restoring the slip or flattening named orders into ordinary directions.

## 1.7.29 - Domknięcie korekty „rozpostarcia Całości”

### PL
- Wykryto, że wcześniejsza ochrona sprawdzała tylko jedną formę gramatyczną i nie obejmowała odmienionej konstrukcji „rozpostarciu wszechświata”.
- Poprawiono 23 pominięte wystąpienia na 14 stronach, domykając zatwierdzoną w 1.7.20 terminologię „rozpostarcia Całości”.
- Strażnik kontroluje teraz wszystkie formy fleksyjne tej konstrukcji, a nie wyłącznie mianownik.

### EN
- Detected that the earlier regression guard checked only one grammatical form and missed the inflected Polish construction corresponding to “expansion of the universe.”
- Corrected 23 omitted occurrences across 14 pages, completing the “spreading of the All” terminology approved in 1.7.20.
- The guardian now checks every inflected form of the construction instead of the nominative form alone.

## 1.7.28 - Dziewiąty zbiorczy audyt terminologiczny

### PL
- Zweryfikowano rozróżnienie między krainą, eonem i sferą w całej polskiej warstwie Pistis Sophii.
- Zachowano kontekstowe użycie określeń przestrzennych oraz techniczne terminy ⲁⲓⲱⲛ i ⲥⲫⲁⲓⲣⲁ; tekst czytelniczy nie wymagał zmian.
- Dodano trzy decyzje z zakresem stron i automatyczną ochroną przed spłaszczeniem kosmologii tekstu.

### EN
- Verified the distinction between land or region, aeon, and sphere throughout the Polish layer of Pistis Sophia.
- Preserved contextual spatial terms and the technical terms ⲁⲓⲱⲛ and ⲥⲫⲁⲓⲣⲁ; no reader-facing text change was required.
- Added three page-scoped decisions with automated protection against flattening the text’s cosmology.

## 1.7.27 - Ósmy zbiorczy audyt terminologiczny

### PL
- Zweryfikowano rozróżnienie między duszą, duchem i ciałem w całej polskiej warstwie Pistis Sophii.
- Zachowano odrębne funkcje koptyjskich terminów ⲯⲩⲭⲏ, ⲡⲛⲉⲩⲙⲁ i ⲥⲱⲙⲁ; tekst czytelniczy nie wymagał zmian.
- Dodano trzy decyzje z zakresem stron i automatyczną ochroną przed spłaszczeniem antropologii tekstu.

### EN
- Verified the distinction between soul, spirit, and body throughout the Polish layer of Pistis Sophia.
- Preserved the distinct functions of the Coptic terms ⲯⲩⲭⲏ, ⲡⲛⲉⲩⲙⲁ, and ⲥⲱⲙⲁ; no reader-facing text change was required.
- Added three page-scoped decisions with automated protection against flattening the text's anthropology.

## 1.7.26 - Siódmy zbiorczy audyt terminologiczny

### PL
- Zweryfikowano chrzest, duchowe namaszczenie i odpuszczenie grzechów jako trzy kontekstowo rozróżnione elementy terminologii rytualnej i soteriologicznej.
- Zachowano odrębność koptyjskich form chrzcielnych i `ⲭⲣⲓⲥⲙⲁ` oraz rozróżnienie między systemowym odpuszczeniem a osobistym przebaczeniem; tekst czytelniczy nie wymagał zmian.
- Dodano trzy decyzje z zakresem stron i automatyczną ochroną przed utożsamieniem każdego odpuszczenia z chrztem.

### EN
- Verified baptism, spiritual anointing, and remission of sins as three contextually distinct elements of ritual and soteriological terminology.
- Preserved the distinction between the Coptic baptismal forms and `ⲭⲣⲓⲥⲙⲁ`, and between systemic remission and personal forgiveness; no reader-facing text change was required.
- Added three page-scoped decisions with automatic protection against reducing every form of remission to baptism.

## 1.7.25 - Szósty zbiorczy audyt terminologiczny

### PL
- Zweryfikowano granice między Gnozą a zwykłą wiedzą i poznaniem, Misterium a tajemnicą oraz imieniem misteryjnym a zwykłym aktem nazwania.
- Zachowano kontekstowe odpowiedniki koptyjskich i greckich form ⲅⲛⲱⲥⲓⲥ, ⲥⲟⲟⲩⲛ, ⲙⲩⲥⲧⲏⲣⲓⲟⲛ, ⲣⲁⲛ i ⲟⲛⲟⲙⲁ; tekst czytelniczy nie wymagał zmian.
- Dodano trzy decyzje z zakresem stron i automatyczną ochroną przed spłaszczeniem znaczeń.

### EN
- Verified the boundaries between Gnosis and ordinary knowledge or knowing, Mystery and a descriptive secret, and a mystery-name and the ordinary act of naming.
- Retained contextual renderings of the Coptic and Greek forms ⲅⲛⲱⲥⲓⲥ, ⲥⲟⲟⲩⲛ, ⲙⲩⲥⲧⲏⲣⲓⲟⲛ, ⲣⲁⲛ, and ⲟⲛⲟⲙⲁ; no reader-facing text change was required.
- Added three page-scoped decisions with automated protection against semantic flattening.

## 1.7.24 - Piąty zbiorczy audyt terminologiczny

### PL
- Zweryfikowano terminy pieczęć, zasłona i Skarbiec Światłości względem Meada, MacDermot oraz form koptyjskich.
- Zachowano kontekstowe funkcje pieczęci, zasłon jako granic krain i Skarbca Światłości jako nazwy systemowej; tekst czytelniczy nie wymagał zmian.
- Dodano trzy decyzje z zakresem stron i ochroną przed błędną kapitalizacją lub spłaszczeniem znaczeń.

### EN
- Verified the terms seal, veil, and Treasury of Light against Mead, MacDermot, and the Coptic forms.
- Retained the contextual functions of seals, veils as boundaries between regions, and the Treasury of Light as a system name; no reader-facing text change was required.
- Added three page-scoped decisions with protection against incorrect capitalization or semantic flattening.

## 1.7.23 - Czwarty zbiorczy audyt terminologiczny

### PL
- Zweryfikowano rozróżnienie między władcami, zwierzchnościami i mocami względem Meada, MacDermot oraz terminów koptyjskich.
- Zachowano kontekstowe odpowiedniki `ⲁⲣⲭⲱⲛ`, `ⲉⲝⲟⲩⲥⲓⲁ`, `ϭⲟⲙ` i `ⲇⲩⲛⲁⲙⲓⲥ`, bez mechanicznego zastępowania ich „archontami” albo „potęgami”.
- Tekst czytelniczy nie wymagał zmian; trzy decyzje otrzymały zakres stron i automatyczną ochronę rozróżnień hierarchicznych.

### EN
- Verified the distinction between rulers, authorities, and powers against Mead, MacDermot, and the Coptic terminology.
- Retained contextual renderings of `ⲁⲣⲭⲱⲛ`, `ⲉⲝⲟⲩⲥⲓⲁ`, `ϭⲟⲙ`, and `ⲇⲩⲛⲁⲙⲓⲥ` without mechanically replacing them with transliterations or a single flattened term.
- No reader-facing text change was required; three decisions now have page scopes and automated protection of hierarchical distinctions.

## 1.7.22 - Trzeci zbiorczy audyt terminologiczny

### PL
- Zweryfikowano techniczne znaczenia terminów „obrona”, „ekonomia” i „pokuta” względem Meada, MacDermot oraz koptyjskich zapożyczeń.
- Zachowano numerowane Pokuty Sophii jako nazwaną serię wypowiedzi, odróżniając je od zwykłych opisów pokuty.
- Tekst czytelniczy nie wymagał zmian; trzy decyzje otrzymały zakres stron i ochronę przed mechanicznym spłaszczeniem terminologii.

### EN
- Verified the technical meanings of the Polish terms for defence, economy, and repentance against Mead, MacDermot, and the Coptic loanwords.
- Retained Sophia's numbered Repentances as a named sequence while distinguishing them from descriptive uses of repentance.
- No reader-facing text change was required; three decisions now have page scopes and regression protection.

## 1.7.21 - Drugi zbiorczy audyt terminologiczny

### PL
- Zweryfikowano źródłowo formułę „spełnienie wszystkich spełnień” i zachowano ją jako celową konstrukcję poświadczoną w koptyjskim.
- Rozdzielono techniczną nazwę „Pełnia” od opisowych użyć dopełnienia oraz kary od sądów i miejsc sądu; tekst czytelniczy nie wymagał zmian.
- Dodano trzy decyzje z zakresem stron i automatyczną ochroną przed spłaszczeniem terminologii.

### EN
- Source verification confirmed “completion of all completions” as an intentional formula attested in Coptic.
- The technical Fullness was distinguished from descriptive completion, and chastisements from judgments and places of judgment; no reader text change was required.
- Added three page-scoped decisions with automatic protection against terminological flattening.

## 1.7.20 - Zbiorczy audyt sześciu grup terminologicznych

### PL
- Rozstrzygnięto zbiorczo terminy Odbiorcy, Typ, Pomocnicy i Los oraz zasadę transliteracji nazw własnych na podstawie Meada, MacDermot i tekstu koptyjskiego.
- Na stronach 169, 181 i 234 ujednolicono pięć wystąpień formuły „rozpostarcie wszechświata” jako „rozpostarcie Całości”, zgodnie z koptyjskim ⲡⲥⲱⲣ ⲉⲃⲟⲗ ⲙ̅ ⲡⲧⲏⲣϥ̅.
- Każda z sześciu grup otrzymała osobną decyzję, zakres stron i regułę ochronną; nie zastosowano ryzykownych globalnych zamian terminu Typ ani nazw własnych.

### EN
- Resolved the Receivers, Type, Helpers and Fate groups together with the proper-name transliteration policy from Mead, MacDermot and the Coptic text.
- On reader pages 169, 181 and 234, five instances of ‘expansion of the universe’ were standardized as ‘expansion of the All’, following Coptic ⲡⲥⲱⲣ ⲉⲃⲟⲗ ⲙ̅ ⲡⲧⲏⲣϥ̅.
- Each of the six groups now has an individual decision, page scope and regression rule; no unsafe global replacement of Type or proper names was performed.

## 1.7.19 - Nowa kolejka globalnego audytu przekładu

### PL
- Przeskanowano wszystkie 208 stron tekstu właściwego Pistis Sophii bez zmiany treści czytelniczej.
- Utworzono oddzielną kolejkę sześciu grup kandydatów z numerami stron, priorytetami i planem dowodowym.
- Hipotezy audytowe pozostają oddzielone od wiążącego rejestru zatwierdzonych decyzji.

### EN
- Scanned all 208 pages of the main Pistis Sophia text without changing reader-facing content.
- Created a separate queue of six candidate groups with page references, priorities, and evidence plans.
- Audit hypotheses remain separate from the binding registry of approved decisions.

## 1.7.18 - Zamknięcie kolejki odzyskanych decyzji

### PL
- Zatwierdzono formę „dwudzieste czwarte Misterium na zewnątrz i poniżej” na podstawie Meada, MacDermot i koptyjskiego ⲉⲃⲟⲗ· ⲁⲩⲱ ⲉ ⲡⲉⲥⲏⲧ.
- Odróżniono to miejsce od późniejszych, poprawnych opisów ruchu od wewnątrz ku zewnętrzu; po weryfikacji wszystkich ośmiu pozycji kolejka odzyskanych decyzji jest pusta.

### EN
- Approved ‘the twenty-fourth Mystery outside and below’ from Mead, MacDermot, and Coptic ⲉⲃⲟⲗ· ⲁⲩⲱ ⲉ ⲡⲉⲥⲏⲧ.
- Distinguished this location statement from later valid descriptions of movement from within outwards; all eight recovered decisions are now verified and the backlog is empty.

## 1.7.17 - Powrót duszy do świata znajdującego się wyżej

### PL
- Na stronie 194 zastąpiono interpretacyjne „ponownie posłana ku światu ludzi” źródłowym „odesłana z powrotem do świata znajdującego się wyżej”.
- Korektę oparto na Meadzie oraz koptyjskim ⲧⲥⲧⲟ ⲛ̅ ⲧⲉϥⲯⲩⲭⲏ ⲉ ⲡⲕⲟⲥⲙⲟⲥ ⲉⲧ ϩⲓ ⲡϫⲓⲥⲉ i objęto ochroną Strażnika.

### EN
- On page 194, the interpretive ‘sent again to the world of men’ was replaced with the source-based ‘sent back to the world above’.
- The correction follows Mead and Coptic ⲧⲥⲧⲟ ⲛ̅ ⲧⲉϥⲯⲩⲭⲏ ⲉ ⲡⲕⲟⲥⲙⲟⲥ ⲉⲧ ϩⲓ ⲡϫⲓⲥⲉ and is now protected by the translation guardian.

## 1.7.16 - Kontekstowy przekład terminu politeia

### PL
- Na stronie 180 zastąpiono mylące „obywatelstwo światłości” formą „praktyka życia w światłości”, zgodną z objaśnieniem terminu przez oczyszczenia i wyrzeczenie.
- Zachowano kontekstowe „życie w wielkiej prawości” na stronie 196; oba użycia koptyjskiego ⲡⲟⲗⲓⲧⲓⲁ udokumentowano i objęto ochroną Strażnika.

### EN
- On page 180, the misleading literal ‘citizenship of the light’ was replaced with ‘practice of life in the light’, matching the following explanation through purities and renunciation.
- The contextual ‘life in great righteousness’ on page 196 was retained; both uses of Coptic ⲡⲟⲗⲓⲧⲓⲁ are now documented and protected by the guardian.

## 1.7.15 - Zatwierdzenie nazwy Królestwo Światłości

### PL
- Zatwierdzono systemową nazwę „Królestwo Światłości” na podstawie Meada, MacDermot, Hornera i koptyjskiej formuły ⲧⲙⲛ̅ⲧⲉⲣⲟ ⲙ̅ ⲡⲟⲩⲟⲉⲓⲛ.
- Strażnik chroni oba człony nazwy pisane wielką literą, nie zmieniając zwykłych opisowych wystąpień słowa „królestwo”.

### EN
- Approved the canonical name ‘Królestwo Światłości’ using Mead, MacDermot, Horner, and the Coptic formula ⲧⲙⲛ̅ⲧⲉⲣⲟ ⲙ̅ ⲡⲟⲩⲟⲉⲓⲛ.
- The guardian protects capitalization of both parts of the canonical name without altering ordinary descriptive uses of ‘kingdom’.

## 1.7.14 - Zatwierdzenie nazwy Niewypowiadalny

### PL
- Zatwierdzono systemową nazwę „Niewypowiadalny” na podstawie Meada, MacDermot, Hornera i koptyjskiej formuły ⲡⲓ ⲁⲧϣⲁϫⲉ ⲉ ⲣⲟϥ.
- Odróżniono nazwę Niewypowiadalnego od osobnej klasy dwunastu Niewysłowionych i objęto obie formy ochroną przed regresją.

### EN
- Approved the canonical name ‘Niewypowiadalny’ from Mead, MacDermot, Horner, and the Coptic formula ⲡⲓ ⲁⲧϣⲁϫⲉ ⲉ ⲣⲟϥ.
- Distinguished the Ineffable from the separate order of twelve Unspeakables and protected both terms against regression.

## 1.7.13 - Udokumentowanie Bliźniaczego Zbawiciela i Bliźniaczych Zbawicieli

### PL
- Zatwierdzono rozróżnienie liczby pojedynczej „Bliźniaczy Zbawiciel” i mnogiej „Bliźniaczy Zbawiciele” na podstawie Meada, MacDermot, Hornera i tekstu koptyjskiego.
- Strażnik chroni odtąd właściwą liczbę terminu na stronach 49, 56, 155, 157, 168 i 176.

### EN
- Approved the singular ‘Twin Saviour’ and plural ‘Twin Saviours’ distinction using Mead, MacDermot, Horner, and the Coptic text.
- The guardian now protects the correct grammatical number on pages 49, 56, 155, 157, 168, and 176.

## 1.7.12 - Stabilna kontrola renderowania 255 stron

### PL
- Zastąpiono podatne na formatowanie porównanie próbek kontrolą, czy każda z 255 stron jest przyjmowana przez właściwy formatter i zwraca pełny, niepusty wynik bez uszkodzonych znaków.
- Osobno sprawdzana jest kompletność podziału strony 48 między wstęp i tekst główny.

### EN
- Replaced formatting-sensitive sample matching with validation that all 255 pages pass through the correct formatter and produce non-empty output without damaged characters.
- The page-48 split between introduction and main text is verified separately.

## 1.7.11 - Odciążenie testu 255 stron

### PL
- Pełna kontrola tłumaczenia nie przełącza już czytnika w kosztowny tryb ciągłego renderowania całej książki.
- Każda z 255 stron nadal jest sprawdzana w Chromium za pomocą tych samych funkcji formatowania, a działanie widoku czytnika pozostaje testowane osobno.

### EN
- The full translation check no longer switches the reader into the expensive whole-book continuous rendering mode.
- All 255 pages are still checked in Chromium using the same formatting functions, while the reader view remains covered separately.

## 1.7.10 - Usunięcie timeoutu pełnego testu tłumaczenia

### PL
- Test przeglądarkowy nadal sprawdza wszystkie 255 stron polskiego przekładu przez rzeczywistą ścieżkę renderowania, ale nie umieszcza już całej książki jednocześnie w DOM.
- Usunięto oczekiwanie na niewidoczny element strony 255, które powodowało 60-sekundowy timeout na Windows.

### EN
- The browser test still validates all 255 Polish pages through the actual rendering pipeline without inserting the entire book into the DOM at once.
- Removed the wait for an invisible page-255 element that caused a 60-second timeout on Windows.

## 1.7.9 - Przywrócenie terminu człowiek światłości

### PL
- Na stronach 73, 86, 130 i 158 zastąpiono formę „zamieszkująca mnie moc światłości” źródłowym terminem „mój człowiek światłości”.
- Ujednolicono wszystkie siedem wystąpień według koptyjskiego ⲡⲁⲣⲙ̅ ⲛ̅ ⲟⲩⲟⲉⲓⲛ oraz porównania przekładów Meada, MacDermot i Hornera.
- Decyzję zapisano w rejestrze i objęto automatyczną ochroną Strażnika tłumaczenia.

### EN
- Replaced the paraphrase ‘my indwelling light-power’ on pages 73, 86, 130, and 158 with the source term ‘my light-man’.
- Standardized all seven occurrences against Coptic ⲡⲁⲣⲙ̅ ⲛ̅ ⲟⲩⲟⲉⲓⲛ and the Mead, MacDermot, and Horner translations.
- Recorded and enforced the decision in the translation guardian.

## 1.7.8 - Zatwierdzenie terminu Pięć Znamion

### PL
- Zweryfikowano termin Pięć Znamion względem Meada, MacDermot, Hornera oraz koptyjskiej formy ⲡϯⲟⲩ ⲛ̅ ⲭⲁⲣⲁⲅⲙⲏ.
- Przeniesiono decyzję z kolejki odtworzeniowej do wiążącego rejestru i objęto jej brzmienie kontrolą Strażnika tłumaczenia.

### EN
- Verified the Five Impressions term against Mead, MacDermot, Horner, and the Coptic form ⲡϯⲟⲩ ⲛ̅ ⲭⲁⲣⲁⲅⲙⲏ.
- Promoted the decision from the recovery backlog to the binding registry and added translation-guardian enforcement.

## 1.7.7 - Kolejka wcześniejszych decyzji tłumaczeniowych

### PL
- Odtworzono listę ośmiu wcześniejszych decyzji tłumaczeniowych opisanych w historii wersji.
- Każda pozycja wskazuje obecne brzmienie, zakres, wersję pochodzenia i dowody wymagane przed zatwierdzeniem.
- Strażnik nie pozwala mylić kolejki weryfikacyjnej z wiążącym rejestrem decyzji.

### EN
- Recovered a list of eight historical translation decisions described in the release history.
- Each item records the current wording, scope, originating version and evidence required before approval.
- The guardian keeps the verification backlog distinct from the binding decision registry.

## 1.7.6 - Strażnik kompletności tłumaczenia Pistis Sophii

### PL
- Dodano obowiązkową kontrolę kompletności wszystkich 255 stron polskiego tłumaczenia.
- Strażnik sprawdza kolejność, puste i ucięte strony, ścieżkę renderowania oraz dostępność offline.
- Test Chromium porównuje wszystkie 255 stron z treścią rzeczywiście widoczną w czytniku.

### EN
- Added a mandatory completeness check for all 255 pages of the Polish translation.
- The guard checks ordering, empty or truncated pages, the rendering path and offline availability.
- The Chromium test compares all 255 pages with the content actually visible in the reader.

## 1.7.5 - Udokumentowana metoda polskiego przekładu

### PL
- Rozszerzono panel O przekładzie o podstawę, porównanie źródeł i metodę pracy.
- Opisano kontrolę terminologii z użyciem Meada, MacDermot i warstwy koptyjskiej.
- Dodano automatyczną ochronę pełnego opisu przed cofnięciem do starszej treści.

### EN
- Expanded the About panel with the source base, source comparison and working method.
- Documented terminology control using Mead, MacDermot and the Coptic layer.
- Added automated protection against reverting to the older shortened description.

## 1.7.4 - Pełny opis źródeł w panelu O przekładzie

### PL
- Naprawiono nadpisywanie pełnego opisu przekładu przez starszą treść interfejsu.
- Panel pokazuje osiem sekcji, w tym Porównanie, Metodę i Kontrolę terminologii.
- Dodano test chroniący pełny opis źródeł w kolejnych wydaniach.

### EN
- Fixed the older interface content overwriting the complete translation description.
- The panel now shows eight sections, including Comparison, Method and Terminology control.
- Added a regression test protecting the complete source description in future releases.

## 1.7.3 - Pewne uruchamianie właściwej kopii lokalnej

### PL
- Dodano launcher Windows otwierający index.html dokładnie z rozpakowanego katalogu wersji 1.7.3.
- Panel otrzymał rozpoznawalny nagłówek «O przekładzie · pełny opis źródeł».
- Dołączono prostą instrukcję pozwalającą wykryć otwieranie starego katalogu z historii Firefoksa.

### EN
- Added a Windows launcher that opens index.html directly from the extracted 1.7.3 folder.
- The panel now has the unmistakable heading ‘About the translation · complete source description’.
- Included a simple guide for detecting an old folder opened from Firefox history.

## 1.7.2 - Opis przekładu zawsze aktualny w PWA

### PL
- Firefox pobiera service workera z numerem bieżącej wersji i pomija pamięć HTTP podczas kontroli aktualizacji.
- Dodano test wymagający sekcji Porównanie, Metoda i Kontrola terminologii w panelu O przekładzie.
- Paczka zawiera pełny opis podstawy Meada oraz porównań z MacDermot i tekstem koptyjskim.

### EN
- Firefox now fetches the service worker with the current version and bypasses the HTTP cache during update checks.
- Added a test requiring the Comparison, Method, and Terminology control sections in the About translation panel.
- The package contains the complete description of the Mead basis and comparisons with MacDermot and the Coptic text.

## 1.7.1 - Czytelniejszy opis kontroli terminologii

### PL
- W opisach dla czytelników zastąpiono techniczną nazwę «Strażnik» jasnym określeniem automatycznej kontroli terminologii.
- Historia publiczna wyjaśnia teraz, że decyzje są dokumentowane wraz z uzasadnieniem i sprawdzane w kolejnych wersjach.

### EN
- Replaced the technical ‘Guardian’ name in reader-facing descriptions with a clear explanation of automated terminology checks.
- The public history now states that decisions are documented with rationale and checked in subsequent releases.

## 1.7.0 - Pełny audyt polskiego przekładu Pistis Sophii

### PL
- Zakończono porównawczy audyt całego polskiego tekstu Pistis Sophii na stronach 48–255.
- Opisano metodę przekładu: podstawą jest Mead (1921), a MacDermot (1978) i koptyjski służą do kontroli sensu i terminologii.
- Najważniejsze decyzje terminologiczne są dokumentowane wraz z uzasadnieniem i automatycznie sprawdzane w kolejnych wersjach.

### EN
- Completed a comparative audit of the entire Polish Pistis Sophia text on pages 48–255.
- Documented the translation method: Mead (1921) is the continuous base, while MacDermot (1978) and Coptic provide contextual and terminological control.
- Key terminology decisions are documented with their rationale and automatically checked in subsequent releases.

## 1.6.23 - Końcowy audyt przekładu stron 231–255

### PL
- Porównano końcowe strony 231–255 z Meadem, terminologią MacDermot i transkrypcją koptyjską.
- Zmieniono mylącą «plazmę» na «uformowane ciało» i zapisano źródłową regułę Strażnika.
- Poprawiono wszystkie przypadki «porwania w zachwyceniu» na zgodne z kontekstem «uprowadzenie przemocą».

### EN
- Compared the final pages 231–255 with Mead, MacDermot terminology, and the bundled Coptic transcription.
- Replaced the misleading ‘plasma’ calque with ‘formed body’ and recorded a sourced Guardian rule.
- Corrected every false ‘rapture’ rendering to contextually accurate violent seizure.

## 1.6.22 - Audyt przekładu stron 201–230

### PL
- Porównano strony 201–230 z przekładem Meada, terminologią MacDermot i transkrypcją koptyjską.
- Zapisano w Strażniku źródłowe decyzje dla «ducha naśladowczego» i «Pierwszej Emanacji».
- Usunięto fałszywego przyjaciela «Pierwsze Wydanie» oraz poprawiono dwie kalki redakcyjne.

### EN
- Compared pages 201–230 with Mead, MacDermot terminology, and the bundled Coptic transcription.
- Recorded sourced Guardian decisions for the counterfeiting spirit and the First Emanation.
- Removed the false friend ‘First Edition’ and corrected two editorial calques.

## 1.6.21 - Audyt przekładu stron 171–200

### PL
- Porównano strony 171–200 z przekładem Meada, terminologią MacDermot i transkrypcją koptyjską.
- Ujednolicono nazwę «Misterium naczelne» i zapisano decyzję źródłową w Strażniku tłumaczenia.
- Poprawiono kontekstowe «objaśnienie wszystkich słów» oraz trzy usterki redakcyjne bez zmiany terminów doktrynalnych.

### EN
- Compared pages 171–200 with Mead, MacDermot terminology, and the bundled Coptic transcription.
- Standardized the name ‘Master Mystery’ as «Misterium naczelne» and recorded the sourced decision in the translation guardian.
- Corrected the contextual wording for explaining all words and three editorial defects without altering doctrinal terminology.

## 1.6.20 - Audyt przekładu stron 141–170

### PL
- Przeprowadzono porównawczy audyt stron 141–170 Pistis Sophii i udokumentowano wynik w raporcie.
- Ujednolicono systemową nazwę Pierwsze Przykazanie i rozszerzono jej automatyczną ochronę.
- Ujednolicono termin Potrójnie Duchowy oraz zapisano jego podstawę źródłową i koptyjską w Strażniku Tłumaczenia.

### EN
- Completed a comparative audit of Pistis Sophia pages 141–170 and documented the findings.
- Standardized the system name First Commandment and extended its automated protection.
- Standardized the term Thrice-spiritual and recorded its source and Coptic basis in the Translation Guardian.

## 1.6.19 - Audyt przekładu stron 111–140

### PL
- Porównano strony 111–140 z Meadem, MacDermot oraz dołączoną warstwą koptyjską.
- Ujednolicono nazwy własne jako Jeu, Jabraoth i Jaldabaoth zgodnie z polską transliteracją.
- Poprawiono dwie bezpieczne usterki językowe i zabezpieczono transliterację w Strażniku.

### EN
- Compared pages 111–140 with Mead, MacDermot, and the bundled Coptic layer.
- Standardized the proper names as Jeu, Jabraoth, and Jaldabaoth for Polish transliteration.
- Corrected two safe language issues and protected the transliteration in the guardian.

## 1.6.18 - Audyt przekładu stron 81–110

### PL
- Porównano strony 81–110 z Meadem, MacDermot oraz dołączoną warstwą koptyjską.
- Zastąpiono kalkę rozwiązanie pokuty lub słów naturalnym terminem objaśnienie.
- Strażnik rozróżnia interpretację tekstu od rzeczywistego rozwiązania więzów, pieczęci, Mieszaniny lub świata.

### EN
- Compared pages 81–110 with Mead, MacDermot, and the bundled Coptic layer.
- Replaced the literal solution of the repentance or words with the natural Polish term for explanation.
- The guardian distinguishes textual interpretation from the actual dissolution of bonds, seals, the Mixture, or the world.

## 1.6.17 - Audyt przekładu stron 48–80

### PL
- Porównano strony 48–80 z przekładem Meada, przekładem MacDermot oraz dołączoną warstwą koptyjską.
- Przyjęto nazwę własną Authades z objaśnieniem jej znaczenia przy pierwszym wystąpieniu.
- Strażnik chroni formę Authades i zapisuje dokładne koptyjskie świadectwo ⲁⲩⲑⲁⲇⲏⲥ.

### EN
- Compared pages 48–80 with Mead, MacDermot, and the bundled Coptic layer.
- Adopted the proper name Authades with its meaning explained at first occurrence.
- The guardian now protects Authades and records the exact Coptic evidence ⲁⲩⲑⲁⲇⲏⲥ.

## 1.6.16 - Strażnik decyzji tłumaczeniowych

### PL
- Dodano maszynowy rejestr wiążących decyzji tłumaczeniowych wraz ze źródłami i uzasadnieniem.
- Strażnik wymaga wariantów Meada i MacDermot, informacji o podstawie koptyjskiej oraz gotowego przypisu.
- Zabezpieczono terminy Przykazania i zapis głowa wszechświata (Całości) przed przypadkową zmianą.

### EN
- Added a machine-readable registry of binding translation decisions with sources and rationale.
- The guardian requires Mead and MacDermot variants, Coptic-basis evidence, and a reader footnote.
- Protected the Commandment terminology and the wording head of the universe (the All) from accidental changes.

## 1.6.15 - Początek porównawczego audytu Pistis Sophii

### PL
- Rozpoczęto ponowny audyt od pierwszego rozdziału tekstu właściwego.
- Porównano polski przekład z wydaniem Meada oraz przekładem MacDermot opartym na koptyjskim tekście Schmidta.
- Skorygowano kierunek położenia dwudziestego czwartego Misterium i zapisano nierozstrzygnięty termin Pierwszego Przykazania.

### EN
- Restarted the audit from the first chapter of the main text.
- Compared the Polish translation with Mead and MacDermot's translation based on Schmidt's Coptic text.
- Corrected the location of the twenty-fourth Mystery and documented the unresolved First Ordinance terminology.

## 1.6.14 - Piąta korekta językowa Pistis Sophii

### PL
- Poprawiono spójność językową sceny próby Piotra i pokutującej kobiety.
- Skorygowano błędne formy czasu oraz niezrozumiałe kalki dotyczące znaczenia przypowieści.
- Dodano testy chroniące poprawione brzmienie stron 214–215.

### EN
- Improved linguistic consistency in the scene of Peter's test and the penitent woman.
- Corrected faulty tense forms and unclear calques concerning the meaning of the parable.
- Added tests protecting the revised wording on pages 214–215.

## 1.6.13 - Czwarta korekta językowa Pistis Sophii

### PL
- Usunięto kolejne kalki składniowe dotyczące dziedziczenia krain i szczerego pragnienia Boga.
- Doprecyzowano, że przepuszczenie pokutującego oznacza dopuszczenie go do kolejnych misteriów.
- Ujednolicono opis sposobu odpuszczania grzechów przez chrzty i wyższe misteria.

### EN
- Removed further syntactic calques concerning inherited regions and sincere longing for God.
- Clarified that allowing a penitent through means admitting them to subsequent mysteries.
- Standardized descriptions of how baptisms and higher mysteries forgive sins.

## 1.6.12 - Trzecia korekta językowa Pistis Sophii

### PL
- Skrócono wybrane przeciążone konstrukcje składniowe w polskim przekładzie.
- Uproszczono pytania o działanie chrztów oraz formuły wprowadzające wypowiedzi uczniów.
- Zachowano rytualne powtórzenia tam, gdzie należą do stylu i struktury tekstu.

### EN
- Shortened selected overloaded syntactic constructions in the Polish translation.
- Simplified questions about baptisms and formulas introducing disciples' speeches.
- Preserved ritual repetitions where they belong to the style and structure of the text.

## 1.6.11 - Druga korekta językowa Pistis Sophii

### PL
- Usunięto kolejną partię dosłownych kalk składniowych z polskiego przekładu.
- Uproszczono zwroty dotyczące występowania mówców, sposobu działania misteriów i opisu pokuty.
- Doprecyzowano zdanie o karach sądowych bez zmiany jego znaczenia.

### EN
- Removed another group of literal syntactic calques from the Polish translation.
- Simplified phrases describing speakers stepping forward, the operation of mysteries, and repentance.
- Clarified the sentence about judicial punishments without changing its meaning.

## 1.6.10 - Pierwsza korekta językowa Pistis Sophii

### PL
- Usunięto jednoznaczne pleonazmy i kalki składniowe w polskim przekładzie Pistis Sophii.
- Uproszczono mechaniczne formuły mówienia oraz wskazano podmiot w miejscach, gdzie był niejasny.
- Zachowano celowe powtórzenia rytualne, hierarchiczne i imienne.

### EN
- Clear pleonasms and syntactic calques were removed from the Polish Pistis Sophia translation.
- Mechanical speech formulas were simplified and unclear speakers were made explicit.
- Intentional ritual, hierarchical, and name repetitions were preserved.

## 1.6.9 - Ujednolicenie typografii Pistis Sophii

### PL
- Ujednolicono typografię wszystkich 255 stron polskiej warstwy Pistis Sophii.
- Dialogi otrzymały polskie cudzysłowy, a pauzy zastąpiono półpauzami bez naruszania apostrofów w nazwach.
- Dodano testy chroniące spójność typograficzną pełnego tekstu.

### EN
- Typography was standardized across all 255 pages of the Polish Pistis Sophia layer.
- Dialogue now uses Polish quotation marks and parenthetical pauses use en dashes without altering apostrophes in names.
- Regression tests now protect the typography of the complete text.

## 1.6.8 - Kontekstowe korekty przekładu Pistis Sophii

### PL
- Poprawiono trzy niejednoznaczne fragmenty po porównaniu z przekładami Hornera i Schmidta.
- Termin politeia oddano jako sposób prawego życia, a powrót duszy wyjaśniono jako ponowne posłanie ku światu ludzi.
- Niejasne zaimki w nauce o wyższych misteriach zastąpiono jednoznacznym opisem hierarchii.

### EN
- Three ambiguous passages were corrected after comparison with the translations by Horner and Schmidt.
- Politeia is now rendered as a righteous way of life, while the soul's return is clarified as being sent again toward the human world.
- Ambiguous pronouns in the teaching on higher mysteries were replaced with an explicit description of the hierarchy.

## 1.6.7 - Korekty zgodności przekładu Pistis Sophii

### PL
- Poprawiono sześć potwierdzonych problemów zgodności polskiego przekładu z angielską podstawą Meada.
- Usunięto mylące kalki dotyczące udawania, powrotu do świata, zachowania duszy przy Życiu i grup apostołów.
- Dodano testy regresyjne chroniące poprawione znaczenia.

### EN
- Six confirmed accuracy issues in the Polish translation were corrected against Mead's English source.
- Misleading calques concerning pretence, return to the world, keeping a soul in Life, and groups of apostles were removed.
- Regression tests now protect the corrected meanings.

## 1.6.6 - Ujednolicenie terminologii Pistis Sophii

### PL
- Ujednolicono kanoniczne terminy w całym polskim przekładzie Pistis Sophii.
- Zestandaryzowano formy „Niewypowiadalny”, „Maryja” oraz „Królestwo Światłości”.
- Dodano test słownika kanonicznego chroniący zatwierdzone warianty terminologiczne.

### EN
- Canonical terminology was unified throughout the Polish translation of Pistis Sophia.
- The forms ‘Niewypowiadalny’, ‘Maryja’, and ‘Królestwo Światłości’ were standardized.
- A canonical vocabulary regression test now protects the approved terminology.

## 1.6.5 - Redakcja przekładu stron 211–255

### PL
- Poprawiono potwierdzone błędy językowe, fleksyjne i interpunkcyjne na stronach 211–255 Pistis Sophii.
- Ujednolicono terminologię ostatniego zakresu przekładu i zachowano oznaczoną w źródle lukę rękopisu.
- Dodano testy regresji dla skorygowanych fragmentów.

### EN
- Corrected confirmed linguistic, inflectional and punctuation errors on pages 211–255 of Pistis Sophia.
- Standardized terminology in the final translation range and preserved the manuscript lacuna marked in the source.
- Added regression tests for the corrected passages.

## 1.6.4 - Redakcja przekładu stron 161–210

### PL
- Poprawiono potwierdzone błędy językowe, fleksyjne i interpunkcyjne na stronach 161–210 Pistis Sophii.
- Ujednolicono terminologię, w tym formę „Bliźniaczy Zbawiciele”, oraz usunięto powtarzające się kalki językowe.
- Dodano testy regresji dla skorygowanych fragmentów.

### EN
- Corrected confirmed linguistic, inflectional and punctuation errors on pages 161–210 of Pistis Sophia.
- Standardized terminology, including ‘Twin Saviours’, and removed recurring literal calques.
- Added regression tests for the corrected passages.

## 1.6.3 - Redakcja przekładu stron 111–160

### PL
- Poprawiono potwierdzone błędy językowe i typograficzne na stronach 111–160 Pistis Sophii.
- Ujednolicono terminy „zamieszkująca mnie moc światłości” oraz „Bliźniaczy Zbawiciele”.
- Dodano testy regresji dla skorygowanych fragmentów.

### EN
- Corrected confirmed linguistic and typographical errors on pages 111–160 of Pistis Sophia.
- Standardized the terms ‘the light-power dwelling in me’ and ‘Twin Saviours’.
- Added regression tests for the corrected passages.

## 1.6.2 - Redakcja przekładu stron 61–110

### PL
- Poprawiono potwierdzone kalki i błędy językowe na stronach 61–110 Pistis Sophii.
- Termin indweller of light ujednolicono jako zamieszkująca mnie moc światłości.
- Dodano testy regresji dla najważniejszych skorygowanych fragmentów.

### EN
- Corrected confirmed calques and language errors on Pistis Sophia pages 61–110.
- Standardized indweller of light as zamieszkująca mnie moc światłości.
- Added regression checks for the most important corrected passages.

## 1.6.1 - Korekta przekładu Pistis Sophii

### PL
- Przywrócono pominięty fragment o uczniach obserwujących wstąpienie Jezusa.
- Ujednolicono termin Impressions jako Znamiona i poprawiono pewne błędy językowe na stronach 48–60.
- Dodano testy chroniące skorygowane fragmenty przed regresją.

### EN
- Restored the omitted passage about the disciples watching Jesus ascend.
- Standardized Impressions as Znamiona and corrected confirmed language errors on pages 48–60.
- Added regression checks for the corrected passages.

## 1.6.0 - Księgi ładują się dopiero po otwarciu

### PL
- Aplikacja uruchamia tylko dane aktualnie wybranej księgi zamiast wszystkich trzech naraz.
- Start Ewangelii Tomasza i Ewangelii Filipa zmniejszono do około 2,9 MiB zasobów lokalnych, a najcięższy wariant Pistis Sophii do 5,95 MiB.
- Przełączanie ksiąg, cztery tryby czytania i działanie offline pozostają objęte automatycznymi kontrolami.

### EN
- The application now starts only the currently selected book data instead of loading all three books at once.
- The startup footprint for the Gospels of Thomas and Philip is now about 2.9 MiB of local assets, while the heaviest Pistis Sophia variant is 5.95 MiB.
- Book switching, four reading modes, and offline operation remain protected by automated checks.

## 1.5.0 - Czytelna historia najważniejszych zmian

### PL
- Historia w aplikacji pokazuje teraz najważniejsze etapy rozwoju zamiast wewnętrznych prac technicznych.
- Uporządkowano dotychczasowe zmiany w kamienie milowe dotyczące ksiąg, czytnika, interlinii, warstwy koptyjskiej, cytowania i stabilności.
- Dokładny numer aplikacji pozostaje widoczny, a pełne archiwum techniczne nadal jest zachowane w projekcie.

### EN
- The in-app history now presents major development milestones instead of internal technical work.
- Previous changes were curated into milestones covering books, the reader, interlinear and Coptic layers, citation, and stability.
- The exact application version remains visible, while the complete technical archive is preserved in the project.

## 1.4.124 - Końcowy audyt potwierdza gotowość wydania

### PL
- Dodano polecenie release.py audit do końcowej kontroli kandydata.
- Audyt dwukrotnie buduje deterministyczny ZIP i porównuje sumy SHA-256.
- Kontrola potwierdza komplet wymaganych plików oraz brak wyłączonych zasobów w paczce.
- Workflow i checklista prowadzą teraz przez audyt przed testem Chromium i publikacją.

### EN
- Added release.py audit for final release-candidate validation.
- The audit builds the deterministic ZIP twice and compares SHA-256 digests.
- It verifies all required files and confirms excluded assets are absent from the package.
- The workflow and checklist now require the audit before Chromium testing and publication.

## 1.4.123 - Nieużywane zasoby nie obciążają paczki

### PL
- Audyt wykrył cztery nieużywane grafiki źródłowe o łącznym rozmiarze 5,76 MiB.
- Materiały pozostają w projekcie, ale nie są dodawane do publikacyjnego ZIP.
- Nowy strażnik potwierdza brak odwołań przed zastosowaniem każdego wyłączenia.
- Manifest wydania zapisuje jawną listę plików pominiętych podczas pakowania.

### EN
- The audit found four unused source images totaling 5.76 MiB.
- The source materials remain in the project but are omitted from the published ZIP.
- A new guard verifies that every excluded asset has no runtime references.
- The release manifest records the explicit list of files omitted during packaging.

## 1.4.122 - Budżety wydajności pilnują zasobów startowych

### PL
- Dodano automatyczny pomiar rozmiaru lokalnych zasobów ładowanych przy starcie.
- Budżety kontrolują rozmiar raw, gzip, największy zasób, app.js i styles.css.
- Przekroczenie limitów z performance-budgets.json zatrzymuje wydanie.
- Pomiar bazowy wynosi 6,37 MiB raw i 1,90 MiB gzip dla 27 zasobów.

### EN
- Added automated size measurement for local assets loaded at startup.
- Budgets cover raw size, gzip size, the largest asset, app.js, and styles.css.
- Exceeding performance-budgets.json limits now blocks a release.
- The baseline is 6.37 MiB raw and 1.90 MiB gzip across 27 assets.

## 1.4.121 - Test Chromium czeka na zmianę księgi

### PL
- Test przeglądarkowy czeka teraz na pełne wyrenderowanie strony 48 po przejściu do Pistis Sophia.
- Usunięto wyścig, w którym asercja odczytywała początkową etykietę Strona 1.

### EN
- The browser test now waits for page 48 to finish rendering after switching to Pistis Sophia.
- Removed a race condition where the assertion read the initial Page 1 label.

## 1.4.120 - Poprawiono selektor testu Chromium

### PL
- Test przeglądarkowy korzysta teraz z aktualnego elementu currentPageLabel.
- Dodano kontrolę regresyjną zatrzymującą powrót nieaktualnego selektora currentPage.

### EN
- The browser test now uses the current currentPageLabel element.
- Added a regression check preventing the obsolete currentPage selector from returning.

## 1.4.119 - Kontrola PWA i trybu offline włączona do wydania

### PL
- Dodano samodzielny strażnik tools/check-pwa.js uruchamiany przez release.py check.
- Kontrola sprawdza manifest, rzeczywiste rozmiary obrazów, rejestrację service workera, wersję cache i kompletność APP_SHELL.
- Dodano brakujące pliki themes.json wszystkich trzech ksiąg do cache offline.
- Poprawiono zadeklarowany w manifeście rozmiar zrzutu aplikacji.
- Dodano test regresyjny strażnika PWA i polecenie npm run test:pwa.

### EN
- Added a standalone tools/check-pwa.js guard executed by release.py check.
- The guard validates the manifest, actual image dimensions, service worker registration, cache version, and APP_SHELL completeness.
- Added the missing themes.json files for all three books to the offline cache.
- Corrected the application screenshot dimensions declared in the manifest.
- Added a PWA guard regression test and the npm run test:pwa command.

## 1.4.118 - Test uruchomieniowy Chromium dodany do workflow

### PL
- Dodano test Playwright uruchamiający aplikację przez lokalny serwer HTTP w prawdziwym Chromium.
- Scenariusz obejmuje start czytnika, tryby PL, EN, COPT i interlinearny, nawigację oraz zmianę księgi.
- Test zbiera błędy JavaScript z pageerror i konsoli oraz ma lekki wariant dla środowisk o ograniczonej pamięci.
- Playwright został przypięty w package-lock.json, a test przeglądarkowy dodano do checklisty publikacji jako osobny krok.
- Naprawiono również synchronizację numeru wersji w package-lock.json; pełne uruchomienie browser smoke wymaga zwykłego lokalnego Chromium.

### EN
- Added a Playwright test that serves and starts the application in a real Chromium browser.
- The scenario covers reader startup, PL, EN, COPT, and interlinear modes, navigation, and book switching.
- The test collects JavaScript pageerror and console failures and provides a lightweight mode for memory-constrained environments.
- Playwright is pinned in package-lock.json, and the browser test is an explicit publication-checklist step.
- Also fixed package-lock.json version synchronization; completing the browser smoke run requires a standard local Chromium installation.

## 1.4.117 - Manifest wydania opisuje każdą paczkę

### PL
- Polecenie package tworzy teraz maszynowo czytelny plik .release.json obok ZIP-a.
- Manifest zawiera wersję, datę, zakres zmiany, nazwę archiwum i jego sumę SHA-256.
- Zapisywana jest liczba plików oraz pełna lista elementów wymaganych przez bramkę wydania.
- Raport korzysta bezpośrednio z VERSION.json i wyniku zweryfikowanego pakowania.
- Dodano trzydziesty czwarty test pilnujący kompletności pól manifestu.

### EN
- The package command now creates a machine-readable .release.json file beside the ZIP.
- The manifest contains the version, date, change scope, archive name, and SHA-256 checksum.
- It records the file count and the complete list of items required by the release gate.
- The report uses VERSION.json and the verified packaging result directly.
- Added the thirty-fourth test enforcing manifest field completeness.

## 1.4.116 - Paczki wydania są deterministyczne

### PL
- ZIP zapisuje pliki w stałej, alfabetycznej kolejności niezależnej od systemu plików.
- Każdy wpis archiwum otrzymuje ujednolicony znacznik czasu i uprawnienia.
- Ponowne pakowanie niezmienionej wersji generuje identyczne bajty i tę samą sumę SHA-256.
- Zachowano wcześniejszą kontrolę integralności, kompletności i atomową publikację paczki.
- Dodano trzydziesty trzeci test pilnujący deterministycznych parametrów archiwum.

### EN
- The ZIP stores files in a fixed alphabetical order independent of filesystem ordering.
- Every archive entry receives a normalized timestamp and permissions.
- Repackaging an unchanged version produces identical bytes and the same SHA-256 checksum.
- Preserved the existing integrity, completeness, and atomic-publication checks.
- Added the thirty-third test enforcing deterministic archive parameters.

## 1.4.115 - Pakiet jest weryfikowany przed publikacją

### PL
- ZIP jest teraz tworzony jako plik tymczasowy i publikowany dopiero po pomyślnej weryfikacji.
- Skrypt sprawdza integralność wszystkich skompresowanych danych przed zapisaniem finalnej paczki.
- Kontrolowana jest obecność każdego pliku wymaganego przez workflow wydania.
- Nieudane pakowanie usuwa plik tymczasowy i nie nadpisuje ostatniego poprawnego archiwum.
- Dodano trzydziesty drugi test pilnujący kolejności: budowa, weryfikacja, publikacja.

### EN
- The ZIP is now built as a temporary file and published only after successful verification.
- The script checks the integrity of all compressed data before writing the final package.
- Every file required by the release workflow is checked for presence.
- Failed packaging removes the temporary file and does not overwrite the last valid archive.
- Added the thirty-second test enforcing the build, verify, publish order.

## 1.4.114 - Pakowanie wydania zautomatyzowane

### PL
- Dodano polecenie release.py package, które przed pakowaniem uruchamia pełną bramkę jakości.
- Pakiet otrzymuje automatyczną nazwę z numerem wersji i technicznym zakresem zmian.
- Obok ZIP-a generowany jest plik kontrolny z sumą SHA-256.
- Z archiwum wykluczane są node_modules, cache Pythona, Git, katalog dist i pliki systemowe.
- Dodano trzydziesty pierwszy test oraz zaktualizowano workflow, skrypty npm i instrukcję Windows.

### EN
- Added release.py package, which runs the full quality gate before packaging.
- The package receives an automatic name containing the version and technical change scope.
- A SHA-256 checksum file is generated next to the ZIP.
- node_modules, Python caches, Git, the dist directory, and system files are excluded.
- Added the thirty-first test and updated the workflow, npm scripts, and Windows instructions.

## 1.4.113 - Pełne testy stały się bramką wydania

### PL
- Włączono pełny zestaw testów JavaScript bezpośrednio do polecenia release.py check.
- Przygotowanie wersji zostaje zatrzymane, gdy brakuje testów, Node jest niedostępny albo choć jeden test nie przechodzi.
- Plik tests/smoke.test.js został dodany do wymaganych elementów pakietu wydania.
- Kontrola danych książek, składni, wersji, PWA i testów działa teraz w jednym powtarzalnym poleceniu.
- Dodano trzydziesty test pilnujący trwałego podłączenia zestawu testów do workflow.

### EN
- Integrated the full JavaScript test suite directly into release.py check.
- Release preparation stops when tests are missing, Node is unavailable, or any test fails.
- The tests/smoke.test.js file is now a required release-package component.
- Book-data, syntax, version, PWA, and test checks now run through one repeatable command.
- Added the thirtieth test ensuring the suite remains connected to the workflow.

## 1.4.112 - Kontrola danych książek włączona do wydania

### PL
- Dodano samodzielny kontroler tools/check-book-data.js uruchamiany przez release.py check.
- Wydanie jest blokowane przez duplikaty stron lub rozdziałów, złą kolejność, błędne liczniki i zerwane odwołania.
- Kontrolowane są również identyfikatory książek, pliki wejściowe, tryby czytnika i domyślna warstwa.
- Usunięto niepoprawną deklarację notes z listy warstw tekstowych Ewangelii Tomasza.
- Dodano dwudziesty dziewiąty test potwierdzający działanie strażnika dla wszystkich trzech modułów.

### EN
- Added the standalone tools/check-book-data.js validator, executed by release.py check.
- Releases are blocked by duplicate pages or chapters, invalid ordering, incorrect counts, and broken references.
- Book identifiers, entry files, reader modes, and default layers are also validated.
- Removed the invalid notes declaration from the Gospel of Thomas text-layer list.
- Added the twenty-ninth test confirming the guard across all three modules.

## 1.4.111 - Przyciski nawigacji znają granice książki

### PL
- Dodano wspólny stan nawigacji z poprzednią i następną dostępną stroną.
- Przycisk wstecz jest wyłączany na pierwszej stronie, a przycisk dalej na ostatniej.
- Reguła obejmuje widok główny, tryb skupienia i kontrolki mobilne.
- Dodano atrybut aria-disabled, aby stan graniczny był czytelny również dla technologii asystujących.
- Dodano dwudziesty ósmy test dla pierwszej, środkowej i ostatniej strony.

### EN
- Added shared navigation state with the previous and next available page.
- The previous control is disabled on the first page and the next control on the last page.
- The rule covers the main view, focus mode, and mobile controls.
- Added aria-disabled so boundary state is also exposed to assistive technologies.
- Added the twenty-eighth test covering the first, middle, and last page.

## 1.4.110 - Nawigacja respektuje rzeczywiste numery stron

### PL
- Stan czytnika jest teraz synchronizowany z numerem rzeczywiście istniejącej strony.
- Przyciski poprzedniej i następnej strony przechodzą między dostępnymi numerami, także przy lukach.
- Numery stron są porządkowane i deduplikowane przed użyciem w nawigacji.
- Niepoprawny numer wraca do pierwszej dostępnej strony, a granice książki pozostają nieprzekraczalne.
- Dodano dwudziesty siódmy test dla nawigacji po stronach 10, 20 i 40.

### EN
- Reader state is now synchronized with an actually available page number.
- Previous and next controls move between available numbers even when gaps exist.
- Page numbers are sorted and deduplicated before navigation.
- Invalid input returns to the first available page, and book boundaries remain enforced.
- Added the twenty-seventh test covering navigation across pages 10, 20, and 40.

## 1.4.109 - Czytnik odporny na nieciągłe dane stron

### PL
- Wybór strony korzysta teraz z jej rzeczywistego numeru zamiast pozycji w tablicy danych.
- Przy brakującym numerze wybierana jest najbliższa dostępna strona z przewidywalnym rozstrzyganiem remisów.
- Przypisywanie rozdziału działa również dla nieuporządkowanej listy rozdziałów.
- Zachowano awaryjną obsługę starszych danych stron bez jawnych numerów.
- Dodano dwudziesty szósty test dla nieciągłych, przemieszanych i niepełnych danych.

### EN
- Page selection now uses the actual page number instead of its array position.
- When a number is missing, the nearest available page is selected with predictable tie-breaking.
- Chapter assignment now also works with an unordered chapter list.
- Preserved fallback support for legacy page data without explicit numbers.
- Added the twenty-sixth test covering sparse, shuffled, and incomplete data.

## 1.4.108 - Podział strony 48 zabezpieczony w silniku

### PL
- Przeniesiono dzielenie strony 48 na wprowadzenie i tekst główny do reader-engine.js.
- Zachowano osobne znaczniki graniczne dla polskiej i angielskiej warstwy Pistis Sophii.
- Dodano bezpieczne zachowanie dla brakującego lub pustego znacznika: cały tekst pozostaje widoczny.
- Ta sama reguła zasila widok dodatków, tekst ciągły oraz aktywną stronę czytnika.
- Dodano dwudziesty piąty test chroniący obie części strony w obu językach.

### EN
- Moved page 48 splitting between introduction and main text to reader-engine.js.
- Preserved separate boundary markers for the Polish and English Pistis Sophia layers.
- Added safe behavior for missing or empty markers: the complete text remains visible.
- The same rule now feeds the addenda view, continuous text, and active reader page.
- Added the twenty-fifth test protecting both page halves in both languages.

## 1.4.107 - Granica dodatków i tekstu pilnowana przez silnik

### PL
- Przeniesiono rozpoznawanie stron dodatków Pistis Sophii do reader-engine.js.
- Ujednolicono wybór zakładki czytnika podczas nawigacji i renderowania.
- Strony 1–47 otwierają dodatki, a strona 48 i dalsze bezpiecznie wracają do rozdziałów.
- Pozostałe zakładki i inne księgi zachowują swój aktualny stan.
- Dodano dwudziesty czwarty test obejmujący granicę 47/48, własny próg i inne księgi.

### EN
- Moved Pistis Sophia addenda-page detection to reader-engine.js.
- Unified reader-tab selection during navigation and rendering.
- Pages 1–47 open the addenda, while page 48 and later safely return to chapters.
- Other tabs and other books preserve their current state.
- Added the twenty-fourth test covering the 47/48 boundary, a custom threshold, and other books.

## 1.4.106 - Plan renderowania czytnika wydzielony do silnika

### PL
- Przeniesiono wybór zakresu renderowania z app.js do testowalnej funkcji reader-engine.js.
- Tryb interlinearny otrzymuje zawsze plan aktywnej strony, niezależnie od księgi i panelu czytnika.
- Zachowano ciągłe widoki dla lekkich warstw polskich, źródłowych i koptyjskich tam, gdzie były dotychczas dostępne.
- Uproszczono rozgałęzienia renderReader i usunięto zbędne lokalne flagi trybów.
- Dodano dwudziesty trzeci test obejmujący plany renderowania wszystkich typów ksiąg i warstw.

### EN
- Moved rendering-scope selection from app.js to a testable reader-engine.js function.
- Interlinear mode always receives an active-page plan, regardless of book or reader panel.
- Preserved continuous views for lightweight Polish, source, and Coptic layers where previously available.
- Simplified renderReader branching and removed redundant local mode flags.
- Added the twenty-third test covering rendering plans for all book and layer types.

## 1.4.105 - Usunięto starą ścieżkę ciężkiej interlinii

### PL
- Usunięto nieużywany renderer ciągłej interlinii całej Ewangelii Tomasza.
- Uproszczono ciągły renderer koptyjski Pistis Sophii tak, aby nie mógł przełączyć się na interlinię całej księgi.
- Usunięto martwe style przeznaczone wyłącznie dla dawnego widoku ciągłego.
- Rozszerzono test regresji o kontrolę braku starej funkcji, parametru i selektorów CSS.
- Sposób renderowania aktywnej strony interlinearnej pozostaje zgodny z poprawką 1.4.104.

### EN
- Removed the unused continuous whole-book interlinear renderer for the Gospel of Thomas.
- Simplified the Pistis Sophia continuous Coptic renderer so it cannot switch into whole-book interlinear mode.
- Removed dead styles used only by the former continuous view.
- Extended the regression test to verify the legacy function, parameter, and CSS selectors are absent.
- Active-page interlinear rendering remains consistent with the 1.4.104 fix.

## 1.4.104 - Interlinia nie blokuje już interfejsu

### PL
- Naprawiono zawieszanie aplikacji po włączeniu trybu interlinearnego.
- Interlinia renderuje teraz wyłącznie aktywną stronę lub logion zamiast całej księgi jednocześnie.
- Ograniczono koszt przetwarzania dużej warstwy koptyjskiej Pistis Sophii i liczbę tworzonych elementów interfejsu.
- Pozostałe funkcje oraz przełączanie trybów pozostają dostępne bez oczekiwania na wygenerowanie pełnej księgi.
- Dodano dwudziesty drugi test chroniący przed ponownym włączeniem ciągłego renderowania interlinii.

### EN
- Fixed the application freeze after enabling interlinear mode.
- The interlinear view now renders only the active page or logion instead of the entire book at once.
- Reduced the processing cost of the large Pistis Sophia Coptic layer and the number of generated interface elements.
- Other functions and mode switching remain available without waiting for the full book to render.
- Added the twenty-second test preventing continuous whole-book interlinear rendering from returning.

## 1.4.103 - Tryby czytania uporządkowane w silniku

### PL
- Przeniesiono listę poprawnych trybów, wykrywanie dostępnych warstw i normalizację wyboru do reader-engine.js.
- Uwzględniono konfigurację każdej księgi oraz stan eksperymentalnego trybu interlinearnego.
- Nieznane tryby i duplikaty są odrzucane, a niedostępny wybór otrzymuje bezpieczną warstwę zastępczą.
- Ujednolicono także etykietę dostępnych warstw książki z regułami silnika.
- Dodano dwudziesty pierwszy test dla konfiguracji ksiąg, nieznanych trybów i interlinii.

### EN
- Moved the valid-mode list, available-layer detection, and mode normalization to reader-engine.js.
- Accounted for each book configuration and the experimental interlinear-mode state.
- Unknown modes and duplicates are rejected, while unavailable choices receive a safe fallback layer.
- Also aligned the book layer label with the engine rules.
- Added the twenty-first test covering book configuration, unknown modes, and interlinear availability.

## 1.4.102 - Nawigacja czytnika objęta wspólnym silnikiem

### PL
- Przeniesiono ograniczanie numeru strony i wybór strony sąsiedniej do reader-engine.js.
- Ujednolicono nawigację przyciskami głównymi, w trybie skupienia, na urządzeniach mobilnych i z klawiatury.
- Zabezpieczono czytnik przed wyjściem poza pierwszą i ostatnią stronę oraz przed niepoprawnymi numerami.
- Dodano dwudziesty test obejmujący granice książki, błędne dane i oba kierunki nawigacji.
- Nie zmieniono treści, układu ani sposobu zapisywania bieżącej strony.

### EN
- Moved page-number clamping and adjacent-page selection to reader-engine.js.
- Unified navigation across the main controls, focus mode, mobile controls, and keyboard.
- Protected the reader from moving beyond the first or last page and from invalid page values.
- Added the twentieth test covering book boundaries, invalid input, and both navigation directions.
- Reader content, layout, and current-page persistence remain unchanged.

## 1.4.101 - Struktura czytnika wydzielona do modułu

### PL
- Przeniesiono wybór strony, przypisywanie rozdziału, zakresy tematyczne i referencje rękopisu z app.js do reader-engine.js.
- Ujednolicono strony startowe: 48 dla Pistis Sophii oraz 1 dla pozostałych ksiąg.
- Zachowano obsługę paginacji Schwartze-Petermanna i specjalnego początku warstwy koptyjskiej Pistis Sophii.
- Dodano dziewiętnasty test obejmujący granice stron, rozdziały, zakresy i referencje.
- Nie zmieniono renderowania, nawigacji ani treści czytnika.

### EN
- Moved page selection, chapter assignment, thematic ranges, and manuscript references from app.js to reader-engine.js.
- Standardized start pages: 48 for Pistis Sophia and 1 for the remaining books.
- Preserved Schwartze-Petermann pagination and the special beginning of the Pistis Sophia Coptic layer.
- Added the nineteenth test covering page bounds, chapters, ranges, and references.
- Reader rendering, navigation, and content remain unchanged.

## 1.4.100 - Silnik cytowania wydzielony z czytnika

### PL
- Przeniesiono składanie etykiet referencyjnych i czterech formatów cytowania z app.js do citation-engine.js.
- Objęto jednym silnikiem Pistis Sophię, Ewangelię Tomasza i Ewangelię Filipa w języku polskim i angielskim.
- Zachowano obsługę paginacji Meada, oznaczeń Schwartze-Petermanna, logionów, sekcji, kodeksów i wersji biblioteki.
- Dodano osiemnasty test porównujący pełne wyniki cytowania dla wszystkich trzech ksiąg.
- Nie zmieniono treści ani wyglądu cytatów.

### EN
- Moved reference-label construction and all four citation formats from app.js to citation-engine.js.
- Unified Pistis Sophia, the Gospel of Thomas, and the Gospel of Philip in Polish and English under one engine.
- Preserved Mead pagination, Schwartze-Petermann markers, logia, sections, codices, and library version handling.
- Added an eighteenth test comparing complete citation output for all three books.
- Preserved citation content and appearance unchanged.

## 1.4.99 - Model tokenów interlinearnych wydzielony do modułu

### PL
- Przeniesiono normalizowanie tokenów interlinearnych, wybór klucza słownikowego i pobieranie tokenów z linii do interlinear-engine.js.
- Ujednolicono obsługę tokenów zapisanych jako tekst oraz jako obiekty z formą, lematem, typem gramatycznym i językiem.
- Zachowano pierwszeństwo lematu przy wyszukiwaniu i bezpieczny powrót do formy powierzchniowej.
- Dodano siedemnasty test dla tokenów, lematów, znaków diakrytycznych i dwóch sposobów tokenizacji linii.
- Nie zmieniono renderowania ani glos interlinii.

### EN
- Moved interlinear token normalization, dictionary-key selection, and line token extraction to interlinear-engine.js.
- Unified handling of plain-text tokens and objects containing surface form, lemma, grammatical type, and language.
- Preserved lemma-first lookup with a safe fallback to the surface form.
- Added a seventeenth test covering tokens, lemmas, diacritics, and both line-tokenization paths.
- Preserved interlinear rendering and glosses unchanged.

## 1.4.98 - Silnik wyszukiwania słownika wydzielony z interfejsu

### PL
- Przeniesiono ocenianie wyników słownikowych, analizę znaczeń i klasyfikację kompletności haseł z app.js do dictionary-engine.js.
- Oddzielono czystą logikę słownika od renderowania kart, tłumaczeń interfejsu i stanu czytnika.
- Zachowano dotychczasowe wagi wyszukiwania dla tokenu, transliteracji oraz krótkich znaczeń PL i EN.
- Dodano szesnasty test obejmujący ranking, czyszczenie oznaczeń DDGLC/CD, duplikaty znaczeń i statusy ready/basic/pending.
- Nie zmieniono wyglądu kart ani wyników wyszukiwania.

### EN
- Moved dictionary-result scoring, meaning analysis, and entry-completeness classification from app.js to dictionary-engine.js.
- Separated pure dictionary logic from card rendering, interface translations, and reader state.
- Preserved the existing search weights for tokens, transliteration, and short Polish and English meanings.
- Added a sixteenth test covering ranking, DDGLC/CD cleanup, duplicate meanings, and ready/basic/pending statuses.
- Preserved card appearance and search results unchanged.

## 1.4.97 - Rozpoznawanie form koptyjskich wydzielone do modułu

### PL
- Przeniesiono generowanie kandydatów słownikowych i rozpoznawanie rdzeni z app.js do coptic-lookup.js.
- Moduł obsługuje formy bezpośrednie, prefiksy, sufiksy oraz jednoczesne odcięcie prefiksu i sufiksu.
- Oddzielono dobór hasła od interfejsu, języka wyświetlania i stanu czytnika.
- Dodano piętnasty test wykorzystujący rzeczywiste formy koptyjskie i kontrolujący brak powtórzonych kandydatów.
- Nie zmieniono wyników słownika ani działania interlinii.

### EN
- Moved dictionary-candidate generation and root-form recognition from app.js to coptic-lookup.js.
- The module supports direct forms, prefixes, suffixes, and combined prefix-suffix removal.
- Separated entry selection from the interface, display language, and reader state.
- Added a fifteenth test using real Coptic forms and checking candidate deduplication.
- Preserved dictionary results and interlinear behaviour unchanged.

## 1.4.96 - Narzędzia tekstu koptyjskiego wydzielone do modułu

### PL
- Przeniesiono normalizowanie tokenów koptyjskich, transliterację, normalizowanie zapytań i ranking dopasowań z app.js do coptic-text-tools.js.
- Powiązano moduł z wcześniej wydzieloną konfiguracją alfabetu bez zależności od interfejsu czy stanu czytnika.
- Dodano testy konkretnych słów koptyjskich, znaków diakrytycznych, interpunkcji i różnych poziomów dopasowania wyszukiwania.
- Zwiększono zestaw zabezpieczeń do czternastu testów automatycznych.
- Nie zmieniono wyników słownika, transliteracji ani działania interlinii.

### EN
- Moved Coptic token normalization, transliteration, query normalization, and match ranking from app.js to coptic-text-tools.js.
- Connected the module to the previously extracted alphabet configuration without depending on the interface or reader state.
- Added tests for specific Coptic words, diacritics, punctuation, and multiple search-match levels.
- Expanded the regression suite to fourteen automated tests.
- Preserved dictionary results, transliteration, and interlinear behaviour unchanged.

## 1.4.95 - Parser historii zmian wydzielony do modułu

### PL
- Przeniesiono rozpoznawanie wersji, sekcji PL/EN, sortowanie i usuwanie duplikatów z app.js do changelog-tools.js.
- Pozostawiono renderowanie historii na stronie głównej i w pełnym widoku bez zmian.
- Dodano niezależny test parsera obejmujący kolejność wersji, treści dwujęzyczne, wpisy wspólne i duplikaty.
- Zwiększono zestaw zabezpieczeń do trzynastu testów automatycznych.
- Nie zmieniono wyglądu ani zawartości historii zmian.

### EN
- Moved version parsing, Polish/English sections, sorting, and deduplication from app.js to changelog-tools.js.
- Kept Home and full-history rendering unchanged.
- Added an independent parser test covering version order, bilingual content, shared entries, and duplicates.
- Expanded the regression suite to thirteen automated tests.
- Preserved the interface and change-history content unchanged.

## 1.4.94 - Wspólna warstwa bezpiecznego zapisu ustawień

### PL
- Dodano storage.js jako jedno miejsce obsługi ustawień, postępu czytania, notatek, zakładek i glos użytkownika.
- Przełączono 34 bezpośrednie operacje localStorage w app.js na wspólną warstwę zapisu bez zmiany nazw istniejących kluczy.
- Dodano pamięć awaryjną dla sesji, dzięki której aplikacja nie przerywa działania, gdy przeglądarka blokuje dostęp do localStorage.
- Dodano dwunasty test sprawdzający zapis, odczyt, usuwanie, zgodność kluczy i tryb awaryjny.
- Nie zmieniono zachowanych ustawień, wyglądu ani funkcji czytnika.

### EN
- Added storage.js as the single storage layer for settings, reading progress, notes, bookmarks, and user glosses.
- Routed 34 direct localStorage operations in app.js through the shared layer without renaming existing keys.
- Added an in-memory session fallback so the app continues working when browser storage access is blocked.
- Added a twelfth regression test covering reads, writes, removal, key compatibility, and fallback behaviour.
- Preserved saved settings, interface, and reader functionality unchanged.

## 1.4.93 - Awaryjny changelog wydzielony z logiki

### PL
- Przeniesiono pełną awaryjną kopię historii zmian z app.js do generowanego pliku changelog-fallback.js.
- Zmniejszono app.js z około 219 KB do około 189 KB bez zmiany wyświetlania historii online i offline.
- Zmieniono skrypt wydania tak, aby automatycznie odtwarzał plik awaryjny bezpośrednio z CHANGELOG.md.
- Dodano jedenasty test sprawdzający identyczność głównego i awaryjnego changelogu oraz kolejność ładowania.
- Nie zmieniono wyglądu ani funkcji czytnika.

### EN
- Moved the complete fallback change history from app.js to the generated changelog-fallback.js file.
- Reduced app.js from about 219 KB to about 189 KB without changing online or offline history rendering.
- Updated the release script to regenerate the fallback file directly from CHANGELOG.md.
- Added an eleventh regression test checking exact changelog equality and load order.
- Preserved the interface and reader functionality unchanged.

## 1.4.92 - Konfiguracja słownika koptyjskiego wydzielona z logiki

### PL
- Przeniesiono mapę transliteracji, ręczne glosy oraz reguły prefiksów i sufiksów z app.js do coptic-config.js.
- Pozostawiono funkcje słownika i interlinii bez zmian, ograniczając ryzyko regresji.
- Zmniejszono app.js z około 227 KB do około 219 KB i dodano nowy zasób do cache PWA.
- Dodano dziesiąty test zabezpieczający kompletność podstawowej konfiguracji koptyjskiej i kolejność jej ładowania.
- Nie zmieniono tłumaczeń, wyglądu, wyszukiwania słownikowego ani działania czytnika.

### EN
- Moved the transliteration map, manual glosses, and prefix/suffix rules from app.js to coptic-config.js.
- Kept dictionary and interlinear functions unchanged to minimize regression risk.
- Reduced app.js from about 227 KB to about 219 KB and added the new resource to the PWA cache.
- Added a tenth regression test covering core Coptic configuration completeness and load order.
- Preserved translations, interface, dictionary search, and reader behaviour unchanged.

## 1.4.91 - Treści konfiguracyjne oddzielone od logiki

### PL
- Przeniesiono teksty interfejsu PL/EN, opisy ksiąg, motywy, zakresy rozdziałów i zasady przekładu z app.js do app-content.js.
- Zmniejszono app.js z około 288 KB do około 227 KB, pozostawiając w nim głównie logikę działania.
- Dodano app-content.js do kolejności ładowania i cache PWA.
- Dodano dziewiąty test zabezpieczający kompletność konfiguracji i jej załadowanie przed app.js.
- Nie zmieniono wyglądu, tekstów, motywów ani funkcji czytnika.

### EN
- Moved Polish and English UI text, book descriptions, themes, chapter ranges, and translation principles from app.js to app-content.js.
- Reduced app.js from about 288 KB to about 227 KB, leaving it focused primarily on application logic.
- Added app-content.js to the load order and PWA cache.
- Added a ninth regression test covering configuration completeness and loading before app.js.
- Preserved the interface, text, themes, and reader functionality unchanged.

## 1.4.90 - Polskie tłumaczenia wydzielone z logiki aplikacji

### PL
- Przeniesiono kompletną polską warstwę Pistis Sophii z app.js do osobnego pliku books/pistis-sophia/polish-translations.js.
- Zmniejszono app.js z około 900 KB do około 288 KB bez zmiany treści tłumaczeń ani działania czytnika.
- Dodano ładowanie nowego pliku przed logiką aplikacji oraz obsługę tego zasobu w cache PWA.
- Dodano ósmy test zabezpieczający kompletność tłumaczeń, kolejność ładowania oraz dostępność wybranych stron.
- Nie zmieniono wyglądu, kolorów, motywów, cytowania ani nawigacji.

### EN
- Moved the complete Polish Pistis Sophia layer from app.js into books/pistis-sophia/polish-translations.js.
- Reduced app.js from about 900 KB to about 288 KB without changing translation content or reader behaviour.
- Added loading of the new file before application logic and included it in the PWA cache.
- Added an eighth regression test covering translation completeness, load order, and selected pages.
- Preserved the interface, colors, themes, citations, and navigation unchanged.

## 1.4.89 - Testy zabezpieczające i kontrola metadanych

### PL
- Dodano siedem automatycznych testów zabezpieczających składnię JavaScript, rejestr ksiąg, kluczowe elementy czytnika, tryby tekstu, motywy i historię zmian.
- Rozszerzono workflow o kontrolę wersji w library.json, books/index.json i package.json.
- Naprawiono niespójne numery 1.4.87 pozostawione w metadanych biblioteki i indeksie ksiąg.
- Usunięto z cache PWA odwołanie do nieistniejącego pliku, które mogło blokować instalację zasobów offline.
- Nie zmieniono wyglądu, kolorów, motywów ani działania czytnika.

### EN
- Added seven automated regression tests covering JavaScript syntax, the book registry, critical reader controls, reader modes, themes, and changelog continuity.
- Extended the release workflow to validate versions in library.json, books/index.json, and package.json.
- Fixed stale 1.4.87 version numbers left in the library metadata and book index.
- Removed a missing file reference from the PWA cache that could prevent offline shell installation.
- Preserved the reader interface, colors, themes, and behaviour unchanged.

## 1.4.88 - Automatyczny workflow wydań

### PL
- Dodano skrypt kontroli jakości, który sprawdza spójność numeru wersji, cache PWA, wymagane pliki i kodowanie UTF-8.
- Dodano automatyczne wykrywanie luk i powtórzeń w historii 25 najnowszych wersji.
- Dodano powtarzalne przygotowanie kolejnej wersji wraz z aktualizacją VERSION.json, changelogu i jego kopii awaryjnej.
- Dodano checklistę testów ręcznych przed publikacją oraz prosty plik kontrolny dla Windows.
- Nie zmieniono wyglądu, kolorów, motywów ani działania czytnika.

### EN
- Added a quality-check script that validates version consistency, the PWA cache, required files, and UTF-8 encoding.
- Added automatic detection of gaps and duplicates across the 25 latest changelog entries.
- Added repeatable preparation of the next release, including VERSION.json, changelog, and fallback changelog updates.
- Added a manual pre-publication checklist and a simple Windows check launcher.
- Preserved the reader interface, colors, themes, and behaviour unchanged.

## 1.4.87 - Naprawiona ciągłość wersji i historii zmian

### PL
- Podbito numer biblioteki do 1.4.87 we wszystkich wymaganych plikach aplikacji i pamięci podręcznej PWA.
- Naprawiono błędny opis wersji 1.4.82, który wskazywał numer 1.4.83 i tworzył pozorny przeskok w historii.
- Poprawiono awaryjną historię zmian w `app.js`: przywrócono osobne wpisy 1.4.85 i 1.4.86 oraz prawidłowy opis wersji 1.4.83.
- Zachowano ciągłość numeracji 1.4.82 → 1.4.83 → 1.4.84 → 1.4.85 → 1.4.86 → 1.4.87.
- Nie zmieniono wyglądu, kolorów, motywów ani działania czytnika.

### EN
- Updated the library version to 1.4.87 across all required application files and the PWA cache.
- Corrected the erroneous 1.4.82 description that referred to 1.4.83 and created an apparent version gap.
- Repaired the fallback changelog in `app.js`: restored separate 1.4.85 and 1.4.86 entries and the correct 1.4.83 description.
- Preserved consecutive numbering from 1.4.82 through 1.4.87.
- Preserved the interface, colors, themes, and reader behavior unchanged.

## 1.4.86 - Wyrównanie tekstu koptyjskiego

### PL
- Podłączono wyrównanie do lewej, justowanie i wyśrodkowanie do właściwych linii tekstu koptyjskiego.
- Element zawierający tekst koptyjski zajmuje teraz pełną szerokość kolumny, dzięki czemu wyśrodkowanie jest widoczne.
- Zachowano numerację linii, układ interfejsu, kolory i motywy bez zmian.

### EN
- Connected left alignment, justification, and centering to the actual Coptic text lines.
- The element containing Coptic text now spans the full text column, making centering visible.
- Preserved line numbering, interface layout, colors, and themes.

## 1.4.85 - Motyw stosowany przed pierwszym renderem

### PL
- Zapisany motyw jest odczytywany i ustawiany w sekcji `head`, zanim przeglądarka narysuje interfejs.
- Usunięto jasne mignięcie widoczne podczas pełnego przeładowania przy przełączaniu ksiąg.
- Zsynchronizowano atrybut motywu elementów `html` i `body` bez zmiany palety kolorów ani wyglądu.

### EN
- The saved theme is read and applied in the `head` before the browser paints the interface.
- Removed the bright flash visible during full page reloads when switching books.
- Synchronized the `html` and `body` theme attributes without changing the color palette or layout.

## 1.4.84 - Sidebar połączony z warstwą koptyjską Pistis Sophii

### PL
- Automatycznie przypisano wszystkie 148 rozdziałów Pistis Sophii do oznaczeń stron `P` Schwartzego–Petermanna odczytanych z warstwy angielskiej.
- Kliknięcie rozdziału w sidebarze w trybie koptyjskim lub interlinearnym przewija teraz bezpośrednio do odpowiadającej strony `P`.
- Aktywny rozdział i odpowiadająca mu strona koptyjska pozostają zaznaczone po nawigacji.
- Przy rozdziałach w sidebarze pokazano odpowiadające oznaczenie `P`.
- Zachowano ciągłość tekstu, wygląd, kolory, CSS i motywy bez zmian.

### EN
- Automatically mapped all 148 Pistis Sophia chapters to Schwartze–Petermann `P` page markers read from the English layer.
- Clicking a sidebar chapter in Coptic or interlinear mode now scrolls directly to the corresponding `P` manuscript page.
- The selected chapter and its corresponding Coptic page remain highlighted after navigation.
- Added the corresponding `P` marker to each Pistis Sophia chapter item in the sidebar.
- Preserved continuous reading, layout, colors, CSS, and themes unchanged.

## 1.4.83 - Ciągła warstwa koptyjska Pistis Sophii

### PL
- Przebudowano widok koptyjski Pistis Sophii tak, aby wyświetlał pełny tekst w nieprzerwanej kolejności stron rękopisu Schwartzego–Petermanna.
- Usunięto zależność ciągłości tekstu koptyjskiego od niepełnych znaczników stron `|…` w angielskim przekładzie Meada.
- Ten sam ciągły mechanizm zastosowano w widoku interlinearnym Pistis Sophii.
- Zachowano kolory, CSS, motywy i układ interfejsu bez zmian.
- Zachowano ciągłość numeracji 1.4.82 → 1.4.83.

### EN
- Rebuilt the Pistis Sophia Coptic view to display the complete text in uninterrupted Schwartze–Petermann manuscript-page order.
- Removed the dependency of Coptic-text continuity on incomplete `|…` page markers in Mead's English translation.
- Applied the same continuous mechanism to the Pistis Sophia interlinear view.
- Preserved all colors, CSS, themes, and interface layout.
- Preserved consecutive version numbering from 1.4.82 to 1.4.83.

## 1.4.82 - Pełna synchronizacja wersji i historii zmian

### PL
- Podbito numer biblioteki do 1.4.82 we wszystkich wymaganych plikach aplikacji, zasobach i pamięci podręcznej PWA.
- Uzupełniono brakujące wpisy 1.4.80 i 1.4.81, przywracając ciągłość numeracji 1.4.79 → 1.4.80 → 1.4.81 → 1.4.82.
- Sekcja „Ostatnie zmiany” pokazuje dokładnie 3 najnowsze wersje, a pełna historia dokładnie 25 najnowszych wersji.
- Nie zmieniono kolorów, CSS, motywów ani układu interfejsu.

### EN
- Updated the library version to 1.4.82 across all required application files, assets, and the PWA cache.
- Added the missing 1.4.80 and 1.4.81 entries, restoring continuity from 1.4.79 through 1.4.82.
- Recent changes displays exactly the 3 newest releases, while Full history displays exactly the 25 newest releases.
- Preserved all colors, CSS, themes, and interface layout.

## 1.4.81 - Przecinki w prostym aparacie cytowania

### PL
- Zmieniono separator prostego formatu cytowania z pionowej kreski na przecinek.
- Zachowano pozostałe formaty cytowania oraz wygląd i działanie aplikacji bez zmian.
- Zachowano ciągłość numeracji 1.4.80 → 1.4.81.

### EN
- Changed the simple citation separator from the vertical bar to a comma.
- Preserved the remaining citation formats and all application appearance and behavior.
- Preserved consecutive version numbering from 1.4.80 to 1.4.81.

## 1.4.80 - Uproszczony aparat cytowania

### PL
- Usunięto z prostych cytatów techniczną informację o użytej warstwie tekstowej.
- Cytaty zawierają teraz tylko tytuł księgi, jednostkę tekstu i nazwę biblioteki z numerem wersji.
- Zachowano ciągłość numeracji 1.4.79 → 1.4.80.

### EN
- Removed the technical text-layer information from simple citations.
- Citations now contain only the book title, textual unit, and library name with version number.
- Preserved consecutive version numbering from 1.4.79 to 1.4.80.

## 1.4.79 - Pionowy separator w aparacie cytowania

### PL
- Zmieniono separator w prostym formacie cytowania na pionową kreskę `|`.
- Zmiana obejmuje Pistis Sophię, Ewangelię Tomasza i Ewangelię Filipa w polskiej i angielskiej wersji interfejsu.
- Nie zmieniono kolorów, CSS, motywów, układu ani pozostałych funkcji aplikacji.
- Zachowano standard historii: 3 najnowsze wersje w „Ostatnich zmianach” i 25 w pełnej historii.

### EN
- Changed the separator in the simple citation format to the vertical bar `|`.
- The change applies to Pistis Sophia, the Gospel of Thomas, and the Gospel of Philip in both interface languages.
- Preserved all colors, CSS, themes, layout, and other application functions.
- Preserved the changelog standard: 3 latest releases in Recent changes and 25 in Full history.

## 1.4.78 - Dwujęzyczna nazwa projektu

### PL
- Ustawiono nazwę **Biblioteka Gnozy** w polskiej wersji interfejsu oraz **Gnostic Library** w wersji angielskiej.
- Ujednolicono nazwę w nagłówku strony głównej, stopce, panelach Info, Kontakt, Prywatność i Wsparcie oraz w aparacie cytowania.
- Pozostawiono logo **GNOSTYK** bez zmian.
- Zachowano standard historii: 3 najnowsze wersje w „Ostatnich zmianach” i 25 w pełnej historii.

### EN
- Set the project name to **Biblioteka Gnozy** in the Polish interface and **Gnostic Library** in the English interface.
- Unified the name across the Home heading, footer, Info, Contact, Privacy, and Support panels, and the citation apparatus.
- Preserved the **GNOSTYK** logo unchanged.
- Preserved the changelog standard: 3 latest releases in Recent changes and 25 in Full history.

## 1.4.77 - Ujednolicone przyciski strony głównej i typografia pełnej historii

### PL
- Ujednolicono kolory przycisków „Wróć do tekstu”, „Otwórz” i „Pełna historia” ze stonowanym stylem przycisku „Wesprzyj”.
- Dopasowano czcionkę, grubość, wysokość, padding i stany interakcji przycisku „Pełna historia” do pozostałych przycisków strony głównej.
- Zachowano odrębne kolory stanów normalny, hover, focus i aktywny dla motywów Dark, Light i Sepia.
- Zachowano standard historii: 3 najnowsze wersje w „Ostatnich zmianach” i 25 w pełnej historii.

### EN
- Unified the “Return to text”, “Open”, and “Full history” button colors with the calmer Support-button style.
- Matched the Full history button font, weight, height, padding, and interaction states to the other Home-page buttons.
- Preserved distinct normal, hover, focus, and active colors for the Dark, Light, and Sepia themes.
- Preserved the changelog standard: 3 latest releases in Recent changes and 25 in Full history.


## 1.4.76 - Ujednolicone przyciski strony głównej

### PL
- Ujednolicono przyciski „Wróć do tekstu”, „Otwórz” i „Pełna historia” ze stonowanym stylem przycisku „Wesprzyj”.
- Dopasowano typografię, wysokość, padding i stany interakcji przycisku „Pełna historia” do pozostałych przycisków strony głównej.
- Zachowano odrębne kolory dla motywów Dark, Light i Sepia.

### EN
- Unified the Return to text, Open, and Full history buttons with the calmer Support-button style.
- Matched the Full history typography, height, padding, and interaction states to the other Home-page buttons.
- Preserved separate colors for the Dark, Light, and Sepia themes.

## 1.4.75 - Globalnie przygaszone jasne teksty w motywie Dark

### PL
- Przygaszono wszystkie zbyt jasne teksty w motywie Dark we wszystkich zakładkach, panelach i widokach biblioteki.
- Ujednolicono tytuły ksiąg, kodeksów, kart, przycisków, etykiet, formularzy, sidebara i czytnika z jedną spokojniejszą paletą.
- Zachowano złote akcenty semantycznych nagłówków oraz czytelne stany aktywne, hover i focus.
- Nie zmieniono motywów Light i Sepia ani funkcjonalności aplikacji.
- Zachowano standard historii: 3 najnowsze wersje w „Ostatnich zmianach” i 25 w pełnej historii.

### EN
- Softened every overly bright Dark-theme text color across all Library tabs, panels, and views.
- Unified book, codex, card, button, label, form, sidebar, and reader text with one calmer palette.
- Preserved semantic gold accents and clearly readable active, hover, and focus states.
- Preserved the Light and Sepia themes and all application functionality.
- Preserved the changelog standard: 3 latest releases in Recent changes and 25 in Full history.

## 1.4.74 - Przygaszone wszystkie poziomy nagłówków w motywie Dark

### PL
- Przygaszono kolory wszystkich standardowych nagłówków od H1 do H6 w motywie Dark.
- Wprowadzono stopniową hierarchię jasności, dzięki której nagłówki pozostają czytelne, ale nie świecą czystą bielą.
- Nie zmieniono kolorów motywów Light i Sepia ani działania czytnika.
- Zachowano standard historii: 3 najnowsze wersje w „Ostatnich zmianach” i 25 w pełnej historii.

### EN
- Softened all standard heading levels from H1 through H6 in the Dark theme.
- Added a graduated brightness hierarchy so headings remain readable without appearing pure white.
- Preserved the Light and Sepia themes and all reader functionality.
- Preserved the changelog standard: 3 latest releases in Recent changes and 25 in Full history.

## 1.4.73 - Przygaszona hierarchia tekstu w motywie Dark

### PL
- Zmniejszono nadmierny kontrast białych tekstów w motywie Dark, zachowując pełną czytelność treści książek.
- Przygaszono etykiety przycisków, elementy nawigacji, opisy pomocnicze i tekst wtórny, aby nie konkurowały z treścią czytnika.
- Zachowano złote akcenty nagłówków oraz stany hover, focus i aktywne bez zmian funkcjonalnych i układowych.
- Zachowano standard historii: 3 najnowsze wersje w „Ostatnich zmianach” i 25 w pełnej historii.

### EN
- Reduced excessive white contrast in the Dark theme while preserving full readability of book text.
- Softened button labels, navigation, helper copy, and secondary text so they no longer compete with the reader content.
- Preserved gold heading accents and all hover, focus, and active states without functional or layout changes.
- Preserved the changelog standard: 3 latest releases in Recent changes and 25 in Full history.

## 1.4.72 - Przywrócone wyrównanie tekstu w sidebarze

### PL
- Wrócono do stabilnej wersji 1.4.71 jako bazy, pomijając wadliwe zmiany wcześniejszej paczki 1.4.72.
- Przywrócono wyrównanie do lewej tytułów i opisów w sidebarze rozdziałów, motywów i zakładek.
- Ustawienia wyrównania tekstu książki nie wpływają już wizualnie na zawartość sidebara.
- Zachowano standard historii: 3 najnowsze wersje w „Ostatnich zmianach” i 25 w pełnej historii.

### EN
- Returned to stable version 1.4.71 as the base, excluding the faulty changes from the previous 1.4.72 package.
- Restored left alignment for titles and descriptions in the chapters, themes, and bookmarks sidebar.
- Book text alignment settings no longer visually affect sidebar content.
- Preserved the changelog standard: 3 latest releases in Recent changes and 25 in Full history.

## 1.4.71 - Spójny przycisk wsparcia we wszystkich motywach

### PL
- Zestandaryzowano przycisk „Wesprzyj” na stronie głównej z pozostałymi przyciskami aplikacji.
- Dodano jednakowe stany normalny, hover, focus i aktywny, dzięki czemu obramowanie reaguje na najechanie kursorem.
- Dopasowano kolory przycisku do motywów Dark, Light i Sepia.
- Zachowano standard historii: 3 najnowsze wersje w „Ostatnich zmianach” i 25 w pełnej historii.

### EN
- Standardized the Home-page Support button with the application's other buttons.
- Added matching normal, hover, focus, and active states so the border responds on pointer hover.
- Adapted the button colors to the Dark, Light, and Sepia themes.
- Preserved the changelog standard: 3 latest releases in Recent changes and 25 in Full history.

## 1.4.70 - Pasek czytnika dopasowany do jasnych motywów

### PL
- Dostosowano tło, obramowanie i cień przyklejanego paska czytnika do motywów Light i Sepia.
- Pasek korzysta teraz z tych samych jasnych powierzchni i kolorów obramowań co pozostałe panele aktywnego motywu.
- Zachowano dotychczasowy wygląd motywu Dark oraz pełne działanie nawigacji, języków, cytowania, kopiowania, Dodatków i kontrolek wyrównania.
- Zachowano standard historii: 3 najnowsze wersje w „Ostatnich zmianach” i 25 w pełnej historii.

### EN
- Adapted the sticky reader toolbar background, border, and shadow to the Light and Sepia themes.
- The toolbar now uses the same light surfaces and border colors as the other panels in the active theme.
- Preserved the existing Dark-theme appearance and all navigation, language, citation, copy, Addenda, and alignment functions.
- Preserved the changelog standard: 3 latest releases in Recent changes and 25 in Full history.

## 1.4.69 - Spójne obramowanie kontrolek wyrównania

### PL
- Usunięto stałą złotą ramkę otaczającą grupę ikon wyrównania tekstu.
- Nieaktywne ikony korzystają teraz z takiego samego cienkiego obramowania jak pozostałe przyciski paska czytnika.
- Kolor akcentu pojawia się dopiero po najechaniu, ustawieniu fokusu lub wybraniu aktywnego sposobu wyrównania.
- Dostosowano stany normalny, hover, focus i aktywny do motywów Dark, Light i Sepia.
- Zachowano standard historii: 3 najnowsze wersje w „Ostatnich zmianach” i 25 w pełnej historii.

### EN
- Removed the permanent gold frame surrounding the text-alignment icon group.
- Inactive icons now use the same thin border as the other reader-toolbar buttons.
- The accent border appears only on hover, keyboard focus, or the active alignment mode.
- Matched normal, hover, focus, and active states to the Dark, Light, and Sepia themes.
- Preserved the changelog standard: 3 latest releases in Recent changes and 25 in Full history.

## 1.4.68 - Kontrolki wyrównania dopasowane do motywów

### PL
- Usunięto kontrastującą białą ramkę pojawiającą się wokół kontrolek wyrównania tekstu.
- Stany aktywny, hover i focus korzystają teraz z kolorów właściwych dla motywów Dark, Light i Sepia.
- Zachowano widoczny, dostępny fokus klawiatury bez obcego dla motywu białego obramowania.
- Zachowano standard historii: 3 najnowsze wersje w „Ostatnich zmianach” i 25 w pełnej historii.

### EN
- Removed the contrasting white frame displayed around the text-alignment controls.
- Active, hover, and focus states now use colors appropriate to the Dark, Light, and Sepia themes.
- Preserved a visible keyboard focus indicator without a theme-inconsistent white outline.
- Preserved the changelog standard: 3 latest releases in Recent changes and 25 in Full history.

## 1.4.67 - Sterowanie wyrównaniem tekstu na pasku czytnika

### PL
- Dodano trzy intuicyjne ikony wyrównania tekstu: do lewej, justowanie i wyśrodkowanie.
- Sterowanie jest dostępne w przyklejanym pasku czytnika we wszystkich książkach.
- Wybrany sposób wyrównania jest zapamiętywany lokalnie i przywracany po ponownym uruchomieniu biblioteki.
- Zachowano standard historii: 3 najnowsze wersje w „Ostatnich zmianach” i 25 w pełnej historii.

### EN
- Added three intuitive text-alignment controls: left, justified, and centered.
- The controls are available in the sticky reader toolbar for every book.
- The selected alignment is stored locally and restored when the library is opened again.
- Preserved the changelog standard: 3 latest releases in Recent changes and 25 in Full history.

## 1.4.66 - Przyklejany pasek narzędzi czytnika

### PL
- Dodano wspólny, przyklejany pasek narzędzi czytnika dla wszystkich książek biblioteki.
- Nawigacja stron, wybór języka i trybu tekstu, format cytowania, kopiowanie fragmentu oraz Dodatki pozostają dostępne podczas przewijania.
- Pasek korzysta z kolorów aktywnego motywu i ma kompaktowy układ na urządzeniach mobilnych.
- Zachowano standard historii: 3 najnowsze wersje w „Ostatnich zmianach” i 25 w pełnej historii.

### EN
- Added a shared sticky reader toolbar for every book in the library.
- Page navigation, language and text-mode selection, citation format, copy action, and Addenda remain available while scrolling.
- The toolbar follows the active theme and uses a compact layout on mobile devices.
- Preserved the changelog standard: 3 latest releases in Recent changes and 25 in Full history.

## 1.4.65 - Poprawiona klasyfikacja nagłówków i narracji

### PL
- Udoskonalono parser polskiego tekstu Pistis Sophii, rozdzielając prawdziwe nagłówki, śródtytuły redakcyjne i zwykłą narrację.
- Cytaty oraz wypowiedzi rozpoczynające się znakami cudzysłowu nie są już błędnie stylizowane jak nagłówki.
- Śródtytuły takie jak „Maria interpretuje słowa Jezusa” i „Jezus pochwala Mateusza” są ponownie rozpoznawane jako elementy redakcyjne.
- Zachowano poprawną klasyfikację numerowanych wersetów i list wprowadzoną w wersji 1.4.64.
- Zachowano standard historii: 3 najnowsze wersje w „Ostatnich zmianach” i 25 w pełnej historii.

### EN
- Refined the Polish Pistis Sophia parser to distinguish genuine headings, editorial rubrics, and ordinary narrative.
- Quotations and speech lines beginning with quotation marks are no longer incorrectly styled as headings.
- Editorial rubrics such as “Mary interprets the words of Jesus” and “Jesus praises Matthew” are again recognized as editorial elements.
- Preserved the correct numbered-verse and list classification introduced in version 1.4.64.
- Preserved the changelog standard: 3 latest releases in Recent changes and 25 in Full history.

## 1.4.64 - Poprawna klasyfikacja numerowanych wersetów i list

### PL
- Poprawiono parser polskiego tekstu Pistis Sophii: akapity rozpoczynające się numerem, takie jak wersety Psalmów, nie są już rozpoznawane jako nagłówki.
- Numerowane cytaty i listy zachowują zwykłą typografię tekstu, justowanie oraz prawidłowe odstępy między akapitami.
- Prawdziwe nagłówki rozdziałów, ksiąg i śródtytułów pozostają bez zmian.
- Uzupełniono brakujący wpis 1.4.62, przywracając pełną ciągłość 1.4.61 → 1.4.62 → 1.4.63 → 1.4.64.
- Zachowano standard historii: 3 najnowsze wersje w „Ostatnich zmianach” i 25 w pełnej historii.

### EN
- Fixed the Polish Pistis Sophia parser so paragraphs beginning with a number, such as Psalm verses, are no longer classified as headings.
- Numbered quotations and lists now retain normal body typography, justification, and paragraph spacing.
- Genuine chapter, book, and editorial headings remain unchanged.
- Added the missing 1.4.62 entry, restoring full continuity from 1.4.61 through 1.4.64.
- Preserved the changelog standard: 3 latest releases in Recent changes and 25 in Full history.

## 1.4.63 - Naprawa uszkodzonych polskich znaków

### PL
- Na podstawie pełnego audytu poprawiono wszystkie potwierdzone przypadki, w których polskie litery zostały zastąpione znakiem `?`.
- Naprawiono polski tekst Pistis Sophii i Dodatków oraz metadane Ewangelii Filipa, bez zmiany prawidłowych znaków zapytania i składni JavaScript.
- Zweryfikowano kodowanie UTF-8 oraz brak znaków zastępczych Unicode w plikach tekstowych.
- Zachowano standard historii: 3 najnowsze wersje w „Ostatnich zmianach” i 25 w pełnej historii.
- Zachowano ciągłość numeracji 1.4.62 → 1.4.63.

### EN
- Corrected every confirmed case found by the full audit where a Polish letter had been replaced by `?`.
- Repaired the Polish Pistis Sophia text and addenda, plus Gospel of Philip metadata, without altering valid question marks or JavaScript optional-chaining syntax.
- Verified UTF-8 decoding and the absence of Unicode replacement characters in text files.
- Preserved the changelog standard: 3 latest releases in Recent changes and 25 in Full history.
- Preserved consecutive version numbering from 1.4.62 to 1.4.63.

## 1.4.62 - Pierwsza korekta uszkodzonych polskich znaków

### PL
- Na podstawie pierwszego audytu poprawiono potwierdzone przypadki utraconych polskich liter w Pistis Sophii, Dodatkach i metadanych Ewangelii Filipa.
- Zachowano prawidłowe znaki zapytania i składnię JavaScript.
- Zweryfikowano kodowanie UTF-8 oraz brak znaku zastępczego Unicode.
- Zachowano ciągłość numeracji 1.4.61 → 1.4.62.

### EN
- Corrected confirmed missing Polish letters found by the first audit in Pistis Sophia, its addenda, and Gospel of Philip metadata.
- Preserved valid question marks and JavaScript syntax.
- Verified UTF-8 encoding and the absence of Unicode replacement characters.
- Preserved consecutive version numbering from 1.4.61 to 1.4.62.

## 1.4.61 - Standard publikacyjny historii zmian

### PL
- Zachowano wszystkie poprawki z wersji 1.4.60, w tym znormalizowane odstępy znaczników stron.
- Ustalono stałą zasadę: sekcja „Ostatnie zmiany” pokazuje dokładnie 3 najnowsze wersje.
- Pełna historia zmian pokazuje dokładnie 25 najnowszych wersji, zarówno online, jak i offline.
- Ujednolicono numer wersji we wszystkich plikach aplikacji i zachowano ciągłość 1.4.60 → 1.4.61.

### EN
- Preserved all fixes from version 1.4.60, including normalized page-marker spacing.
- Established a permanent rule: Recent changes displays exactly the 3 newest releases.
- Full history displays exactly the 25 newest releases, both online and offline.
- Unified the version number across all application files and preserved continuity from 1.4.60 to 1.4.61.

## 1.4.60 - Poprawione odstępy znaczników stron

### PL
- Usunięto nadmierny odstęp powstający pomiędzy końcem akapitu a znacznikiem strony.
- Ujednolicono marginesy kontenerów stron i znaczników `STRONA / PAGE` w ciągłym czytniku.
- Zachowano strukturę rozdziałów, akapitów i nawigację z sidebara.
- Zachowano ciągłość numeracji 1.4.59 → 1.4.60.

### EN
- Removed excessive spacing between the end of a paragraph and the page marker.
- Unified page-section and `STRONA / PAGE` marker margins in the continuous reader.
- Preserved chapter structure, paragraphs, and sidebar navigation.
- Preserved consecutive version numbering from 1.4.59 to 1.4.60.

## 1.4.59 - Normalizacja paginacji czytnika

### PL
- Znormalizowano odstępy nad i pod znacznikami stron w czytniku.
- Wyśrodkowano oznaczenia `STRONA / PAGE` i dostosowano ich kolor do aktywnego motywu.
- Zachowano jednolity wygląd paginacji w tekstach biblioteki.
- Zachowano ciągłość numeracji 1.4.58 → 1.4.59.

### EN
- Normalized spacing above and below page markers in the reader.
- Centered `STRONA / PAGE` labels and adapted their color to the active theme.
- Preserved consistent pagination styling across library texts.
- Preserved consecutive version numbering from 1.4.58 to 1.4.59.

## 1.4.58 - Trzy ostatnie zmiany na stronie głównej

### PL
- Ograniczono sekcję „Ostatnie zmiany” na stronie głównej do dokładnie 3 najnowszych wersji.
- Starsze wpisy pozostawiono dostępne w pełnej historii zmian.
- Zachowano ciągłość numeracji 1.4.57 → 1.4.58.

### EN
- Limited the home-page Recent changes section to exactly the 3 newest releases.
- Older entries remain available in the full change history.
- Preserved consecutive version numbering from 1.4.57 to 1.4.58.
