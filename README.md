# Qdrant — Porównanie metryk podobieństwa wektorowego

Projekt laboratoryjny na zajęcia z przedmiotu Tworzenie aplikacji z wykorzystaniem IDE oraz wsparciem AI (TAZW, WWSI, studia podyplomowe).  
Eksperyment porównuje cztery metryki odległości/podobieństwa dostępne w Qdrant na zbiorze danych 20 studentów z semantycznymi embeddingami tekstu.

Pełne wyniki i wnioski: [`raport.md`](raport.md)

---

## Stos technologiczny

| Komponent | Wersja / szczegóły |
|---|---|
| Node.js | ESM (`"type": "module"`) |
| TypeScript | tsx (bez kompilacji do JS) |
| Baza wektorowa | Qdrant (Cloud lub lokalny Docker) |
| Model embeddingów | `all-MiniLM-L6-v2`, 384 wymiary |
| Runtime modelu | ONNX — lokalne wnioskowanie, brak zewnętrznych API |
| Biblioteki | `@qdrant/js-client-rest`, `fastembed` |

---

## Struktura projektu

```
├── src/
│   ├── index.ts      # Sprawdzenie połączenia z Qdrant (listuje kolekcje)
│   ├── populate.ts   # Tworzy kolekcje, generuje embeddingi, zapisuje dane
│   └── search.ts     # Wykonuje zapytania testowe we wszystkich metrykach
├── local_cache/
│   └── fast-all-MiniLM-L6-v2/   # Model ONNX — pobierany automatycznie przy pierwszym uruchomieniu, nie commitowany do repo
├── raport.md         # Pełny raport z wynikami eksperymentu
├── package.json
└── tsconfig.json
```

---

## Konfiguracja

Utwórz plik `.env` w katalogu głównym projektu:

```env
QDRANT_URL=https://<twoj-klaster>.qdrant.io
QDRANT_API_KEY=<twoj-klucz-api>
```

> Lokalny Qdrant przez Docker: `QDRANT_URL=http://localhost:6333`, `QDRANT_API_KEY=` (pusty).

---

## Uruchomienie

```bash
# Instalacja zależności
npm install

# 1. Sprawdź połączenie z Qdrant
npm run start

# 2. Utwórz kolekcje i załaduj dane (uruchom raz)
npm run populate

# 3. Wykonaj wszystkie zapytania testowe
npm run search
```

### Co robi każdy skrypt?

**`populate.ts`**
- Usuwa stare kolekcje (jeśli istnieją) i tworzy 4 nowe: `students_cosine`, `students_euclid`, `students_dot`, `students_manhattan`
- Generuje lokalnie 384-wymiarowe embeddingi dla 20 opisów studentów (model `all-MiniLM-L6-v2` przez ONNX Runtime)
- Zapisuje identyczne wektory do każdej kolekcji — jedyną różnicą jest skonfigurowana metryka odległości

**`search.ts`**
- Wykonuje 6 zapytań (3 tematy × 2 języki: PL/EN) w każdej z 4 kolekcji
- Wypisuje top-10 wyników z rankingiem i score'em dla każdej kombinacji metryka × zapytanie

---

## Kolekcje i metryki

| Kolekcja | Metryka | Interpretacja score |
|---|---|---|
| `students_cosine` | Cosine similarity | wyższy = bardziej podobny |
| `students_euclid` | Euclidean distance | niższy = bardziej podobny |
| `students_dot` | Dot product | wyższy = bardziej podobny |
| `students_manhattan` | Manhattan distance (L1) | niższy = bardziej podobny |

---

## Zapytania testowe

| # | Temat | PL | EN |
|---|---|---|---|
| 1 | Student AI z wysoką średnią | *student sztucznej inteligencji z wysoką średnią* | *artificial intelligence student with high GPA* |
| 2 | Dobry student | *dobry student* | *good student* |
| 3 | Matematyka i fizyka | *matematyka i fizyka* | *mathematics and physics* |

---

## Uwaga o kodowaniu (Windows)

Skrypt `search.ts` zawiera polskie znaki diakrytyczne w stringach. PowerShell 5.1 domyślnie używa kodowania Windows-1252 — zapis pliku bez jawnego UTF-8 uszkodzi te znaki bez żadnego błędu kompilacji.

Jeśli wyniki wyglądają niepoprawnie (np. zbyt wysokie score'y dla zapytań PL), sprawdź kodowanie pliku w edytorze — powinno być **UTF-8 bez BOM**.

W PowerShell 5.1 przy operacjach na plikach zawsze używaj flagi `-Encoding UTF8`. PowerShell 7+ używa UTF-8 domyślnie.
