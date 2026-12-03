// Katalog książek.
// DEFAULT_BOOKS to zbiór startowy. Bibliotekarz może dodawać, edytować i usuwać książki
// w panelu „Moje konto” – zmiany zapisują się w przeglądarce (klucz sp6_books).
// Gdy w js/katalog-data.js jest opublikowany katalog (np. zsynchronizowany z Librus e-biblioteką),
// zastępuje on zbiór startowy u wszystkich odwiedzających.
// category: "lektura-1-3" | "lektura-4-6" | "lektura-7-8" | "popularne"
import { CATALOG, CATALOG_STAMP } from "./katalog-data.js";

const STARTER_BOOKS = [
  { id: "b01", title: "Pan Tadeusz", author: "Adam Mickiewicz", year: 1834, category: "lektura-7-8", copies: 12, isNew: false,
    desc: "Epopeja narodowa o życiu szlachty na Litwie w latach 1811–1812 – spór o zamek, polowania, uczty i miłość Tadeusza i Zosi. Naszego patrona, Michała Elwiro Andriollego, znamy właśnie z ilustracji do tego dzieła." },
  { id: "b02", title: "W pustyni i w puszczy", author: "Henryk Sienkiewicz", year: 1911, category: "lektura-4-6", copies: 8, isNew: false,
    desc: "Staś i Nel zostają porwani w czasie powstania Mahdiego i przemierzają Afrykę – pełna przygód opowieść o odwadze, przyjaźni i odpowiedzialności." },
  { id: "b03", title: "Akademia pana Kleksa", author: "Jan Brzechwa", year: 1946, category: "lektura-4-6", copies: 10, isNew: false,
    desc: "Adaś Niezgódka trafia do niezwykłej szkoły, w której uczy się kleksografii, przędzenia liter i odczytywania snów. Klasyka pełna humoru i fantazji." },
  { id: "b04", title: "Mały Książę", author: "Antoine de Saint-Exupéry", year: 1943, category: "lektura-7-8", copies: 9, isNew: false,
    desc: "Pilot rozbity na Saharze spotyka chłopca z małej planety. Poetycka opowieść o przyjaźni, miłości i o tym, co naprawdę ważne." },
  { id: "b05", title: "Kamienie na szaniec", author: "Aleksander Kamiński", year: 1943, category: "lektura-7-8", copies: 11, isNew: false,
    desc: "Prawdziwa historia Rudego, Alka i Zośki – harcerzy Szarych Szeregów walczących w okupowanej Warszawie." },
  { id: "b06", title: "Hobbit, czyli tam i z powrotem", author: "J.R.R. Tolkien", year: 1937, category: "lektura-4-6", copies: 6, isNew: false,
    desc: "Bilbo Baggins wyrusza z krasnoludami i czarodziejem Gandalfem po skarb strzeżony przez smoka Smauga." },
  { id: "b07", title: "Opowieści z Narnii. Lew, czarownica i stara szafa", author: "C.S. Lewis", year: 1950, category: "lektura-4-6", copies: 7, isNew: false,
    desc: "Czwórka rodzeństwa przechodzi przez szafę do krainy skutej wieczną zimą przez Białą Czarownicę." },
  { id: "b08", title: "Chłopcy z Placu Broni", author: "Ferenc Molnár", year: 1907, category: "lektura-4-6", copies: 9, isNew: false,
    desc: "Chłopcy z Budapesztu bronią swojego placu zabaw przed czerwonoskórymi. Wzruszająca opowieść o lojalności i honorze małego Nemeczka." },
  { id: "b09", title: "Dzieci z Bullerbyn", author: "Astrid Lindgren", year: 1947, category: "lektura-1-3", copies: 10, isNew: false,
    desc: "Lisa i jej przyjaciele z małej szwedzkiej wioski przeżywają codzienne, radosne przygody przez cały rok." },
  { id: "b10", title: "Ten obcy", author: "Irena Jurgielewiczowa", year: 1961, category: "lektura-4-6", copies: 6, isNew: false,
    desc: "Grupa przyjaciół spędzających wakacje nad rzeką spotyka tajemniczego Zenka, który uciekł z domu. Książka o dorastaniu i odpowiedzialności." },
  { id: "b11", title: "Latarnik", author: "Henryk Sienkiewicz", year: 1881, category: "lektura-7-8", copies: 8, isNew: false,
    desc: "Skawiński, stary tułacz, zostaje latarnikiem w Aspinwall. Lektura „Pana Tadeusza” budzi w nim tęsknotę za ojczyzną." },
  { id: "b12", title: "Balladyna", author: "Juliusz Słowacki", year: 1839, category: "lektura-7-8", copies: 8, isNew: false,
    desc: "Dramat o ambicji i zbrodni: Balladyna, by zdobyć męża i władzę, nie cofa się przed niczym. Baśniowy świat Goplany i Skierki." },
  { id: "b13", title: "Zemsta", author: "Aleksander Fredro", year: 1838, category: "lektura-7-8", copies: 8, isNew: false,
    desc: "Komedia o sporze Cześnika i Rejenta o mur graniczny w zamku – pełna humoru, intryg i niezapomnianych postaci jak Papkin." },
  { id: "b14", title: "Opowieść wigilijna", author: "Charles Dickens", year: 1843, category: "lektura-7-8", copies: 7, isNew: false,
    desc: "Skąpy Ebenezer Scrooge w wigilijną noc odwiedzają trzy duchy, które pokazują mu przeszłość, teraźniejszość i przyszłość." },
  { id: "b15", title: "O psie, który jeździł koleją", author: "Roman Pisarski", year: 1967, category: "lektura-1-3", copies: 9, isNew: false,
    desc: "Historia psa Lampo, który samodzielnie podróżował pociągami po Włoszech i zaprzyjaźnił się z rodziną zawiadowcy stacji." },
  { id: "b16", title: "Pinokio", author: "Carlo Collodi", year: 1883, category: "lektura-1-3", copies: 6, isNew: false,
    desc: "Drewniany pajacyk wystrugany przez Dżepetta przeżywa przygody, które uczą go, że kłamstwo ma krótkie nogi… i długi nos." },
  { id: "b17", title: "Kubuś Puchatek", author: "A.A. Milne", year: 1926, category: "lektura-1-3", copies: 7, isNew: false,
    desc: "Miś o bardzo małym rozumku i jego przyjaciele ze Stumilowego Lasu – Prosiaczek, Kłapouchy, Tygrys i Krzyś." },
  { id: "b18", title: "Felix, Net i Nika oraz Gang Niewidzialnych Ludzi", author: "Rafał Kosik", year: 2004, category: "popularne", copies: 4, isNew: true,
    desc: "Trójka przyjaciół z gimnazjum rozwiązuje zagadkę tajemniczych zdarzeń w szkole. Technologia, humor i przygoda." },
  { id: "b19", title: "Charlie i fabryka czekolady", author: "Roald Dahl", year: 1964, category: "popularne", copies: 3, isNew: true,
    desc: "Charlie znajduje złoty bilet i wraz z czwórką innych dzieci zwiedza niezwykłą fabrykę Willy'ego Wonki." },
  { id: "b20", title: "Harry Potter i Kamień Filozoficzny", author: "J.K. Rowling", year: 1997, category: "popularne", copies: 5, isNew: true,
    desc: "Jedenastoletni Harry dowiaduje się, że jest czarodziejem, i rozpoczyna naukę w Szkole Magii i Czarodziejstwa w Hogwarcie." },
  { id: "b21", title: "Tajemniczy ogród", author: "Frances Hodgson Burnett", year: 1911, category: "popularne", copies: 4, isNew: true,
    desc: "Osierocona Mary odkrywa zamknięty od lat ogród i razem z nowymi przyjaciółmi przywraca go – i siebie – do życia." },
  { id: "b22", title: "Ania z Zielonego Wzgórza", author: "Lucy Maud Montgomery", year: 1908, category: "popularne", copies: 4, isNew: true,
    desc: "Rezolutna, rudowłosa sierota trafia na Wyspę Księcia Edwarda i podbija serca mieszkańców Avonlea." },
];

export const DEFAULT_BOOKS = CATALOG.length ? CATALOG : STARTER_BOOKS;

export const CATEGORIES = {
  "lektura-1-3": "Lektury kl. 1–3",
  "lektura-4-6": "Lektury kl. 4–6",
  "lektura-7-8": "Lektury kl. 7–8",
  "popularne": "Popularne",
};

const KEY = "sp6_books", STAMP_KEY = "sp6_books_stamp";
function load() {
  try {
    // Opublikowano nowszy katalog – lokalna kopia jest nieaktualna.
    if ((localStorage.getItem(STAMP_KEY) || "") !== CATALOG_STAMP) {
      localStorage.removeItem(KEY);
      localStorage.setItem(STAMP_KEY, CATALOG_STAMP);
    }
    const v = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(v) && v.length) return v;
  } catch {}
  return JSON.parse(JSON.stringify(DEFAULT_BOOKS));
}

/** Żywa lista książek – wspólna dla wszystkich modułów strony. */
export const BOOKS = load();

export function saveBooks() {
  try { localStorage.setItem(KEY, JSON.stringify(BOOKS)); } catch {}
}

export function resetBooks() {
  BOOKS.splice(0, BOOKS.length, ...JSON.parse(JSON.stringify(DEFAULT_BOOKS)));
  try { localStorage.removeItem(KEY); } catch {}
}

export const findBook = (id) => BOOKS.find((b) => b.id === id);

/** Zawartość pliku js/katalog-data.js z obecnym katalogiem – do opublikowania na GitHubie. */
export function catalogModule() {
  const stamp = new Date().toISOString();
  return `// Katalog biblioteki opublikowany z panelu bibliotekarza (${stamp}).
// Ten plik zastępuje zbiór startowy u wszystkich odwiedzających stronę.
// Aby wrócić do zbioru startowego, ustaw: export const CATALOG = [];
export const CATALOG_STAMP = ${JSON.stringify(stamp)};
export const CATALOG = ${JSON.stringify(BOOKS, null, 1)};
`;
}
