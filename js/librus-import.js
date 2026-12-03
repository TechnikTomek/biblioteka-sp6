// ==========================================================
// Import / synchronizacja katalogu z pliku wyeksportowanego z Librus e-biblioteki.
// Strona jest statyczna (GitHub Pages), więc nie łączy się z Librusem bezpośrednio:
// bibliotekarz eksportuje katalog do pliku (CSV / Excel) albo kopiuje tabelę,
// a tutaj dane są rozpoznawane, grupowane i scalane z katalogiem strony.
// ==========================================================

/** Pola katalogu i nagłówki, po których rozpoznajemy kolumny (bez polskich znaków, małe litery). */
export const FIELDS = {
  title: { label: "Tytuł", keys: ["tytul", "title", "tytul i odpowiedzialnosc", "nazwa"] },
  author: { label: "Autor", keys: ["autor", "autorzy", "author", "odpowiedzialnosc", "tworca"] },
  year: { label: "Rok wydania", keys: ["rok", "rok wydania", "data wydania", "year", "rw"] },
  isbn: { label: "ISBN", keys: ["isbn", "isbn/issn", "issn"] },
  signature: { label: "Sygnatura", keys: ["sygnatura", "sygn", "syg", "sygnatura miejscowa"] },
  inventory: { label: "Nr inwentarza", keys: ["nr inwentarza", "numer inwentarza", "inwentarz", "nr inw", "inw", "kod kreskowy", "barcode"] },
  copies: { label: "Liczba egzemplarzy", keys: ["egzemplarze", "liczba egzemplarzy", "ilosc", "ilosc egzemplarzy", "liczba egz", "egz", "szt", "copies"] },
  category: { label: "Dział / kategoria", keys: ["kategoria", "dzial", "rodzaj", "zbior", "kolekcja", "typ", "gatunek", "lektura", "klasa"] },
  publisher: { label: "Wydawnictwo", keys: ["wydawnictwo", "wydawca", "publisher", "nakladca"] },
  desc: { label: "Opis", keys: ["opis", "adnotacja", "streszczenie", "uwagi", "description"] },
};

const norm = (s) => String(s ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l").replace(/[^a-z0-9/ ]+/g, " ").replace(/\s+/g, " ").trim();

/** Klucz do porównywania książek: ISBN, a gdy go brak – tytuł + nazwisko autora. */
export function matchKey(b) {
  const isbn = String(b.isbn || "").replace(/[^0-9X]/gi, "").toUpperCase();
  if (isbn.length >= 10) return "isbn:" + isbn;
  const t = norm(b.title).replace(/^(the|a) /, "");
  const surname = norm(b.author).split(" ").filter((w) => w.length > 1).sort((a, b) => b.length - a.length)[0] || "";
  return "ta:" + t + "|" + surname;
}

// ---------- Odczyt plików ----------
/** Tekst z pliku: najpierw UTF-8, a gdy się nie da – Windows-1250 (częste w eksportach z Excela). */
export function decode(buf) {
  try { return new TextDecoder("utf-8", { fatal: true }).decode(buf).replace(/^﻿/, ""); }
  catch { return new TextDecoder("windows-1250").decode(buf); }
}

/** CSV/TSV z wykrywaniem separatora (; , tab) i obsługą cudzysłowów. */
export function parseDelimited(text) {
  const first = text.split(/\r?\n/).find((l) => l.trim()) || "";
  const count = (ch) => first.split(ch).length - 1;
  const sep = ["\t", ";", ",", "|"].sort((a, b) => count(b) - count(a))[0];
  const rows = [];
  let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"' && cell === "") q = true;
    else if (c === sep) { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.map((r) => r.map((x) => x.trim())).filter((r) => r.some(Boolean));
}

let xlsxLib = null;
function loadXLSX() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  return xlsxLib ||= new Promise((ok, fail) => {
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
    s.onload = () => ok(window.XLSX);
    s.onerror = () => { xlsxLib = null; fail(new Error("Nie udało się wczytać czytnika plików Excel. Sprawdź internet albo zapisz plik jako CSV.")); };
    document.head.append(s);
  });
}

/** Wiersze tabeli (tablica tablic) z dowolnego obsługiwanego pliku. */
export async function readFile(file) {
  const name = file.name.toLowerCase();
  const buf = await file.arrayBuffer();
  if (/\.(xlsx|xls|ods)$/.test(name)) {
    const X = await loadXLSX();
    const wb = X.read(buf, { type: "array" });
    const ws = wb.Sheets[wb.SheetNames[0]];
    return X.utils.sheet_to_json(ws, { header: 1, raw: false, defval: "" })
      .map((r) => r.map((x) => String(x).trim())).filter((r) => r.some(Boolean));
  }
  const text = decode(buf);
  if (/\.json$/.test(name)) return jsonRows(JSON.parse(text));
  if (/\.html?$/.test(name)) return htmlRows(text);
  return parseDelimited(text);
}

function jsonRows(data) {
  const list = Array.isArray(data) ? data : data.books || data.items || data.data || [];
  const keys = [...new Set(list.flatMap((o) => Object.keys(o)))];
  return [keys, ...list.map((o) => keys.map((k) => String(o[k] ?? "")))];
}

/** Tabela skopiowana ze strony (HTML) – np. wynik wyszukiwania w e-bibliotece zapisany jako plik. */
export function htmlRows(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const tables = [...doc.querySelectorAll("table")].sort((a, b) => b.rows.length - a.rows.length);
  if (!tables.length) return [];
  return [...tables[0].rows].map((tr) => [...tr.cells].map((td) => td.textContent.replace(/\s+/g, " ").trim())).filter((r) => r.some(Boolean));
}

// ---------- Rozpoznanie kolumn ----------
export function detectColumns(header) {
  const map = {};
  const h = header.map(norm);
  for (const [field, { keys }] of Object.entries(FIELDS)) {
    let idx = h.findIndex((x) => keys.includes(x));
    if (idx < 0) idx = h.findIndex((x) => keys.some((k) => k.length > 3 && x.startsWith(k)));
    if (idx >= 0 && !Object.values(map).includes(idx)) map[field] = idx;
  }
  return map;
}

/** Czy pierwszy wiersz to nagłówki? (rozpoznaliśmy w nim przynajmniej tytuł) */
export function hasHeader(rows) {
  return rows.length > 0 && "title" in detectColumns(rows[0]);
}

// ---------- Kategorie ----------
export function guessCategory(raw, title, fallback) {
  const s = norm(raw);
  const m = s.match(/(?:kl(?:asa|asy)?\s*)?([1-8])\s*(?:-|do| )\s*([1-8])/) || s.match(/kl(?:asa|asy)?\s*([1-8])/);
  if (/lektur/.test(s) || m) {
    const n = m ? Number(m[2] || m[1]) : 0;
    if (n >= 1 && n <= 3) return "lektura-1-3";
    if (n >= 4 && n <= 6) return "lektura-4-6";
    if (n >= 7) return "lektura-7-8";
  }
  if (/lektur/.test(s)) return fallback === "popularne" ? "lektura-4-6" : fallback;
  if (s) return "popularne";
  return fallback;
}

const cleanAuthor = (a) => {
  let s = String(a || "").replace(/\[.*?\]|\(.*?\)/g, "").replace(/\s+/g, " ").trim().replace(/[.;,]+$/, "");
  // „Sienkiewicz, Henryk” → „Henryk Sienkiewicz” (pierwszy autor)
  const first = s.split(/\s*;\s*/)[0];
  const m = first.match(/^([^,]+),\s*([^,]+)$/);
  return m ? `${m[2].trim()} ${m[1].trim()}` : first;
};
const cleanTitle = (t) => String(t || "").split(" / ")[0].replace(/\s+/g, " ").replace(/\s*[/:;]\s*$/, "").trim();
const toYear = (y) => { const m = String(y || "").match(/(1[4-9]\d\d|20\d\d)/); return m ? Number(m[1]) : null; };
const toCopies = (c) => { const n = parseInt(String(c || "").replace(/\D/g, ""), 10); return Number.isFinite(n) && n > 0 ? Math.min(n, 500) : null; };

/**
 * Z wierszy tabeli robi listę książek. Gdy plik ma wiersz na egzemplarz
 * (numery inwentarza, brak kolumny z liczbą), egzemplarze tej samej książki są sumowane.
 */
export function toBooks(rows, map, { header = true, fallbackCategory = "popularne" } = {}) {
  const body = header ? rows.slice(1) : rows;
  const get = (r, f) => (map[f] != null ? r[map[f]] ?? "" : "");
  const groups = new Map();
  const errors = [];
  body.forEach((r, i) => {
    const title = cleanTitle(get(r, "title"));
    if (title.length < 2) { errors.push({ row: i + (header ? 2 : 1), reason: "brak tytułu" }); return; }
    const b = {
      title,
      author: cleanAuthor(get(r, "author")) || "Praca zbiorowa",
      year: toYear(get(r, "year")),
      isbn: String(get(r, "isbn")).replace(/[^0-9Xx-]/g, "").slice(0, 20),
      signature: String(get(r, "signature")).slice(0, 40),
      publisher: String(get(r, "publisher")).slice(0, 80),
      desc: String(get(r, "desc")).slice(0, 600),
      category: guessCategory(get(r, "category"), title, fallbackCategory),
    };
    const copies = map.copies != null ? toCopies(get(r, "copies")) || 1 : 1;
    const k = matchKey(b);
    const g = groups.get(k);
    if (g) {
      g.copies += copies;
      for (const f of ["year", "isbn", "signature", "publisher", "desc"]) if (!g[f] && b[f]) g[f] = b[f];
    } else groups.set(k, { ...b, copies });
  });
  return { books: [...groups.values()], errors };
}

/** Porównanie z obecnym katalogiem: co dojdzie, co się zmieni, czego nie ma w pliku. */
export function diff(current, incoming) {
  const byKey = new Map(current.map((b) => [matchKey(b), b]));
  // drugi klucz: tytuł+autor, gdy w katalogu strony brak ISBN, a w pliku jest
  const byTA = new Map(current.map((b) => [matchKey({ ...b, isbn: "" }), b]));
  // trzeci klucz: tytuł bez podtytułu („Pan Tadeusz, czyli…” = „Pan Tadeusz”)
  const short = (b) => matchKey({ ...b, isbn: "", title: String(b.title).split(/[,.:;(]/)[0] });
  const byShort = new Map(current.map((b) => [short(b), b]));
  const seen = new Set();
  const out = { add: [], update: [], same: [], missing: [] };
  for (const b of incoming) {
    const hit = byKey.get(matchKey(b)) || byTA.get(matchKey({ ...b, isbn: "" })) || byShort.get(short(b));
    if (!hit) { out.add.push(b); continue; }
    seen.add(hit.id);
    const changes = [];
    if (hit.copies !== b.copies) changes.push(`egz. ${hit.copies} → ${b.copies}`);
    if (b.year && hit.year !== b.year) changes.push(`rok ${hit.year || "—"} → ${b.year}`);
    if (b.isbn && hit.isbn !== b.isbn) changes.push("ISBN");
    if (b.signature && hit.signature !== b.signature) changes.push("sygnatura");
    (changes.length ? out.update : out.same).push({ book: hit, incoming: b, changes });
  }
  out.missing = current.filter((b) => !seen.has(b.id));
  return out;
}
