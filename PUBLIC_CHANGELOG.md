# Publiczna historia zmian / Public change history

## 1.7.111 - Przewijanie panelu O przekładzie

### PL
- Po otwarciu panelu „O przekładzie” czytnik przewija stronę do początku jego treści.
- Poprawka działa w widoku komputerowym i mobilnym, bez skoku podczas zamykania panelu.

### EN
- Opening the About translation panel now scrolls the reader to the start of its content.
- The fix works in desktop and mobile views without scrolling when the panel is closed.

## 1.7.104 - Wyrównanie tekstu artykułów

### PL
- Naprawiono wyrównanie do lewej, justowanie i wyśrodkowanie tekstu artykułów w Dodatkach.
- Ustawienie obejmuje teraz lead, akapity, uzasadnienia decyzji translatorskich i notę końcową, bez zmiany nagłówków i etykiet.

### EN
- Fixed left alignment, justification, and centering for article text in Addenda.
- The setting now covers the lead, body paragraphs, translation-decision explanations, and final note without changing headings or labels.

## 1.7.89 - Interlinia połączona z właściwą księgą

### PL
- Naprawiono przejścia z wyników interlinearnych do właściwej księgi i strony lub logionu w Pistis Sophii oraz Ewangelii Tomasza.
- Po przejściu zachowywany jest tryb interlinearny i podświetlane wybrane słowo koptyjskie.
- Dodano test regresyjny pilnujący identyfikatora księgi oraz pełnego adresu przejścia interlinearnego.

### EN
- Fixed interlinear occurrence links so they open the correct book and page or saying in Pistis Sophia and the Gospel of Thomas.
- Interlinear mode and the selected Coptic-word highlight are preserved across book navigation.
- Added a regression test guarding the book identifier and complete interlinear navigation URL.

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

## 1.7.32 - Naturalniejsza polszczyzna bez kalek Meada

### PL
- Poprawiono osiem jednoznacznych kalek archaicznej składni Meada na stronach 64, 104, 105, 120 i 160.
- Naturalniej zapisano pochwałę pytania, jawność odpowiedzi, intensywność światłości oraz niezmierzoną odległość między porządkami.
- Zachowano formuły narracyjne „I stało się”, „odpowiedział i rzekł” oraz misteryjne powtórzenia.

### EN
- Corrected eight unambiguous calques of Mead's archaic syntax on pages 64, 104, 105, 120, and 160.
- Rendered the praise of a question, openness of an answer, intensity of light, and immeasurable distance between orders in more natural Polish.
- Preserved the narrative formulas ‘And it came to pass,’ ‘answered and said,’ and the mystery repetitions.

## 1.7.30 - Korekta dwunastu eonów

### PL
- Audyt liczb i hierarchii wykrył pojedynczą omyłkę Meada: „dwunastu księżyców” w opisie krainy Adamasa.
- Poprawiono ją na „dwunastu eonów” zgodnie z koptyjskim tekstem, który dwukrotnie używa w tym zdaniu tej samej nazwy porządku.

### EN
- The numbers-and-hierarchy audit found a single Mead slip: “twelve moons” in the description of Adamas's region.
- Corrected it to “twelve aeons,” following the Coptic text, which uses the same order name twice in the sentence.

## 1.7.29 - Pełna korekta „rozpostarcia Całości”

### PL
- Poprawiono 23 pominięte formy „rozpostarciu wszechświata” na terminologicznie spójne „rozpostarciu Całości”.
- Zmiana obejmuje 14 stron Pistis Sophii i domyka korektę rozpoczętą w wersji 1.7.20.

### EN
- Corrected 23 previously omitted inflected forms to the terminology-equivalent “spreading of the All.”
- The change covers 14 pages of Pistis Sophia and completes the correction begun in version 1.7.20.

## 1.7.20 - Zbiorczy audyt sześciu grup terminologicznych

### PL
- Rozstrzygnięto zbiorczo terminy Odbiorcy, Typ, Pomocnicy i Los oraz zasadę transliteracji nazw własnych na podstawie Meada, MacDermot i tekstu koptyjskiego.
- Na stronach 169, 181 i 234 ujednolicono pięć wystąpień formuły „rozpostarcie wszechświata” jako „rozpostarcie Całości”, zgodnie z koptyjskim ⲡⲥⲱⲣ ⲉⲃⲟⲗ ⲙ̅ ⲡⲧⲏⲣϥ̅.
- Każda z sześciu grup otrzymała osobną decyzję, zakres stron i regułę ochronną; nie zastosowano ryzykownych globalnych zamian terminu Typ ani nazw własnych.

### EN
- Resolved the Receivers, Type, Helpers and Fate groups together with the proper-name transliteration policy from Mead, MacDermot and the Coptic text.
- On reader pages 169, 181 and 234, five instances of ‘expansion of the universe’ were standardized as ‘expansion of the All’, following Coptic ⲡⲥⲱⲣ ⲉⲃⲟⲗ ⲙ̅ ⲡⲧⲏⲣϥ̅.
- Each of the six groups now has an individual decision, page scope and regression rule; no unsafe global replacement of Type or proper names was performed.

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

## 1.7.9 - Przywrócenie terminu człowiek światłości

### PL
- Na stronach 73, 86, 130 i 158 zastąpiono formę „zamieszkująca mnie moc światłości” źródłowym terminem „mój człowiek światłości”.
- Ujednolicono wszystkie siedem wystąpień według koptyjskiego ⲡⲁⲣⲙ̅ ⲛ̅ ⲟⲩⲟⲉⲓⲛ oraz porównania przekładów Meada, MacDermot i Hornera.
- Decyzję zapisano w rejestrze i objęto automatyczną ochroną Strażnika tłumaczenia.

### EN
- Replaced the paraphrase ‘my indwelling light-power’ on pages 73, 86, 130, and 158 with the source term ‘my light-man’.
- Standardized all seven occurrences against Coptic ⲡⲁⲣⲙ̅ ⲛ̅ ⲟⲩⲟⲉⲓⲛ and the Mead, MacDermot, and Horner translations.
- Recorded and enforced the decision in the translation guardian.

## 1.7.5 - Udokumentowana metoda polskiego przekładu

### PL
- Rozszerzono panel O przekładzie o podstawę, porównanie źródeł i metodę pracy.
- Opisano kontrolę terminologii z użyciem Meada, MacDermot i warstwy koptyjskiej.
- Dodano automatyczną ochronę pełnego opisu przed cofnięciem do starszej treści.

### EN
- Expanded the About panel with the source base, source comparison and working method.
- Documented terminology control using Mead, MacDermot and the Coptic layer.
- Added automated protection against reverting to the older shortened description.

## 1.7.0 - Pełny audyt polskiego przekładu Pistis Sophii

### PL
- Zakończono porównawczy audyt całego polskiego tekstu Pistis Sophii na stronach 48–255.
- Opisano metodę przekładu: podstawą jest Mead (1921), a MacDermot (1978) i koptyjski służą do kontroli sensu i terminologii.
- Najważniejsze decyzje terminologiczne są dokumentowane wraz z uzasadnieniem i automatycznie sprawdzane w kolejnych wersjach.

### EN
- Completed a comparative audit of the entire Polish Pistis Sophia text on pages 48–255.
- Documented the translation method: Mead (1921) is the continuous base, while MacDermot (1978) and Coptic provide contextual and terminological control.
- Key terminology decisions are documented with their rationale and automatically checked in subsequent releases.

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

## 1.4.124 - Stabilna i sprawdzona Biblioteka Gnozy

### PL
- Usprawniono stabilność, działanie offline oraz szybkość i niezawodność aplikacji.
- Czytnik, cztery tryby tekstu, nawigacja i zmiana ksiąg zostały sprawdzone w Chromium.

### EN
- Improved application stability, offline operation, performance, and reliability.
- The reader, four text modes, navigation, and book switching were verified in Chromium.

## 1.4.111 - Pewniejsza nawigacja po księgach

### PL
- Nawigacja respektuje rzeczywiste granice i numery stron każdej księgi.
- Przyciski przechodzenia nie prowadzą już do pustych lub nieistniejących fragmentów.

### EN
- Navigation now respects the actual boundaries and page numbers of every book.
- Navigation controls no longer lead to empty or unavailable passages.

## 1.4.104 - Płynniejszy tryb interlinearny

### PL
- Tryb interlinearny nie blokuje już pozostałych funkcji czytnika.
- Uporządkowano przełączanie pomiędzy tekstem polskim, źródłowym, koptyjskim i interlinearnym.

### EN
- Interlinear mode no longer blocks the other reader functions.
- Switching between Polish, source, Coptic, and interlinear text was improved.

## 1.4.86 - Pełniejsza warstwa koptyjska Pistis Sophii

### PL
- Połączono sidebar i numerację P z odpowiadającymi fragmentami tekstu koptyjskiego.
- Wyrównanie tekstu działa również w warstwie koptyjskiej.

### EN
- Connected the sidebar and P numbering to the corresponding Coptic passages.
- Text alignment now also works in the Coptic layer.

## 1.4.81 - Czytelniejsze cytowanie i kopiowanie

### PL
- Ujednolicono format cytatów dla Pistis Sophii, Ewangelii Tomasza i Ewangelii Filipa.
- Skopiowany fragment zawiera właściwą księgę, jednostkę tekstu i wersję biblioteki.

### EN
- Standardized citation formatting for Pistis Sophia and the Gospels of Thomas and Philip.
- Copied passages include the correct book, text unit, and library version.

## 1.4.78 - Biblioteka Gnozy i Gnostic Library

### PL
- Uporządkowano dwujęzyczną nazwę projektu oraz interfejs polski i angielski.
- Rozwinięto stronę główną, katalog ksiąg, pomoc, ustawienia i informacje o projekcie.

### EN
- Standardized the bilingual project identity and Polish and English interfaces.
- Expanded the home page, book catalogue, help, settings, and project information.

## 1.4.67 - Narzędzia czytania pod ręką

### PL
- Dodano przyklejany pasek czytnika z numerem strony, cytowaniem, kopiowaniem i wyrównaniem tekstu.
- Kontrolki dopasowano do motywów Dark, Light i Sepia.

### EN
- Added a sticky reader toolbar with page navigation, citation, copying, and text alignment.
- Controls were adapted to the Dark, Light, and Sepia themes.

## 1.4.58 - Biblioteka wielu ksiąg

### PL
- Biblioteka udostępnia Pistis Sophię, Ewangelię Tomasza i Ewangelię Filipa.
- Księgi otrzymały wspólny czytnik, stronę główną i uporządkowaną nawigację.

### EN
- The library provides Pistis Sophia and the Gospels of Thomas and Philip.
- The books received a shared reader, home page, and organized navigation.
