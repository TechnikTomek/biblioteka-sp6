# Biblioteka SP nr 6 im. Michała Elwiro Andriollego

Strona biblioteki szkolnej – w pełni statyczna, gotowa do GitHub Pages i Netlify.
Nie wymaga serwera ani bazy danych.

**Adres strony:** https://techniktomek.github.io/biblioteka-sp6/

## Co jest na stronie
- **Start** – nagłówek z pisanym na żywo hasłem, pasek ogłoszeń, interaktywna półka 3D, „Jak wypożyczyć?”, aktualności, cytaty, ciekawostki, polecane książki dla klas, porady dla rodziców, liczniki, oferta, *książka tygodnia* (zmienia się co tydzień), nowości,
  kalendarz wydarzeń, godziny otwarcia z informacją „teraz otwarte / zamknięte”, patron, regulamin, FAQ, kontakt.
- **Katalog** – wyszukiwarka (skrót `/`), kategorie, sortowanie, „tylko dostępne”, ulubione, losowanie książki,
  okno ze szczegółami i opisem każdej książki.
- **Patron** – historia Michała Elwiro Andriollego z osią czasu.
- **Logowanie / rejestracja** – z gotowymi kontami testowymi.
- **Moje konto** – rezerwacje z terminem odbioru, ulubione, limit rezerwacji; dla bibliotekarza panel
  wszystkich rezerwacji z wyszukiwarką, sortowaniem i statystykami.
- Tryb jasny/ciemny, animacje przy przewijaniu, pasek postępu, przycisk „do góry”, wersja na telefon.
  Animacje wyłączają się automatycznie, gdy ktoś ma włączone „ogranicz ruch” w systemie.

## Konta testowe
| Rola | E-mail | Hasło |
|---|---|---|
| Uczeń | `uczen@sp6.pl` | `uczen123` |
| Bibliotekarz | `bibliotekarz@sp6.pl` | `biblio123` |

Na stronie logowania wystarczy kliknąć kafelek konta testowego.

> **Uwaga:** to wersja demonstracyjna. Konta i rezerwacje zapisują się tylko w przeglądarce
> (localStorage) – każdy odwiedzający widzi własne dane, a bibliotekarz nie widzi rezerwacji
> zrobionych na innych komputerach. W „Moje konto” jest przycisk „Przywróć dane testowe”.

## Publikacja na GitHub Pages
1. W repozytorium: **Settings → Pages**.
2. **Source:** `Deploy from a branch`, **Branch:** `main`, folder **`/ (root)`** → **Save**.
3. Po 1–2 minutach strona działa pod adresem podanym wyżej. Każdy push na `main` ją aktualizuje.

## Edycja treści
Wszystkie teksty są w plikach HTML – można je zmieniać w zwykłym edytorze (także bezpośrednio na GitHubie).

| Co | Gdzie |
|---|---|
| Książki startowe | `js/books.js` (bibliotekarz może też edytować katalog w „Moje konto” → „Książki”) |
| Godziny otwarcia, wydarzenia | tablice `HOURS` i `EVENTS` w `index.html` |
| Aktualności | tablica `NEWS` w `index.html` – **wpisy są przykładowe, podmień je na prawdziwe** |
| Pasek ogłoszeń | tablica `TICKER` w `index.html` |
| Hasła w nagłówku | tablica `PHRASES` w `index.html` |
| Cytaty, ciekawostki, polecane dla klas | tablice `QUOTES`, `FACTS`, `RECS` w `index.html` |
| Strona patrona | `patron.html` |
| Kontakt | sekcja „Kontakt” w `index.html` i stopka każdej strony |

Limity wypożyczeń (3 książki, 21/14 dni, jedna prolongata o 14 dni) są na początku `js/app.js`.

## Synchronizacja z Librus e-biblioteką

Librus nie udostępnia publicznego API, a strona działa bez serwera (GitHub Pages), więc nie da się połączyć z e-biblioteką automatycznie. Synchronizacja odbywa się przez plik:

1. W e-bibliotece Librus wyeksportuj katalog do pliku (Excel lub CSV) albo skopiuj tabelę z listą książek.
2. Zaloguj się jako bibliotekarz → **Moje konto → 🔄 Librus** → upuść plik albo wklej tabelę.
3. Sprawdź dopasowanie kolumn i podgląd zmian, a potem kliknij **Synchronizuj katalog**.
   - Egzemplarze tej samej książki (np. wiersz na numer inwentarza) są sumowane.
   - Książki dopasowywane są po ISBN, a gdy go brak, po tytule i nazwisku autora.
   - Opcja **Pełna synchronizacja** usuwa książki, których nie ma w pliku. Wypożyczonych i zarezerwowanych nie usuwa.
4. Kliknij **Pobierz katalog do publikacji** i wgraj plik `katalog-data.js` do folderu `js/` w repozytorium. Wtedy nowy katalog zobaczą wszyscy.

Obsługiwane formaty: CSV, TSV (kodowanie UTF-8 lub Windows-1250), XLS, XLSX, ODS, JSON i HTML.
