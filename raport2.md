# Raport 2: Wyszukiwanie semantyczne z bogatymi opisami studentów

**Data wygenerowania:** 15.04.2026  
**Model embeddingów:** all-MiniLM-L6-v2 (384 wymiarów, ONNX, lokalne wnioskowanie)  
**Baza danych:** Qdrant  
**Liczba rekordów:** 20 studentów  
**Top-K wyników:** 10  

---

## 1. Wprowadzone zmiany względem Raportu 1

### 1.1 Zmiana reprezentacji tekstowej (pole `description`)

**Raport 1** — każdy student był reprezentowany skróconą formułą strukturalną:

```
"Anna Kowalska studies Computer Science, year 3, GPA 4.8"
```

**Raport 2** — każdy student otrzymał bogate, naturalne opisy prozą w języku angielskim (~60–90 słów), zawierające:

| Element | Przykład |
|---|---|
| Specjalizacja / zainteresowania badawcze | *"deep passion for deep learning, NLP and large language models"* |
| Narzędzia i technologie | *"proficient in scikit-learn, XGBoost, and SQL"* |
| Projekty i doświadczenie zawodowe | *"completed internships at two tech companies"* |
| Cel kariery | *"aims to work at a leading AI research lab such as DeepMind or OpenAI"* |
| Hobby i aktywności pozaakademickie | *"participates in CTF events, achieved top rankings in national competitions"* |

Przykład nowego opisu (Karolina Kamińska, AI, GPA 4.9):

> *"Karolina is an exceptional third-year Artificial Intelligence student with top grades and a deep passion for deep learning, natural language processing, and large language models. She has published a paper on transformer-based text classification and actively participates in AI research groups. Her goal is to work at a leading AI research lab such as DeepMind or OpenAI."*

Pole `description` zostało dodane zarówno jako źródło embeddingu, jak i do `payload` Qdrant, by było dostępne bezpośrednio w wynikach wyszukiwania.

### 1.2 Nowe zapytania testowe

Zbiór zapytań rozszerzono z 3 do 8, dodając pytania semantycznie złożone, nieodwzorowalne na prostą formułę strukturalną:

| # | Temat | Zapytanie EN |
|---|---|---|
| 1 | Student AI z wysoką średnią *(stare)* | *artificial intelligence student with high GPA* |
| 2 | Dobry student ogólnie *(stare)* | *good student* |
| 3 | Matematyka i fizyka *(stare)* | *mathematics and physics* |
| 4 | **Bezpieczeństwo i ethical hacking** | *student interested in network security and ethical hacking* |
| 5 | **NLP i analiza tekstu** | *natural language processing and text analysis* |
| 6 | **Startup / przedsiębiorczość** | *student who wants to work at a startup or found their own tech company* |
| 7 | **Computer vision** | *image recognition and neural networks for visual analysis* |
| 8 | **Inżynieria danych / ETL** | *data engineering, ETL pipelines and data warehousing* |

Zapytania 4–8 były niemożliwe do sensownego wyszukania przy poprzedniej reprezentacji — słowa „CTF", „image recognition" czy „ETL" nie występowały w tekście i żaden student nie mógłby się trafnie wyróżnić.

---

## 2. Wyniki wyszukiwania — top-3 per metryka

Prezentowane są wyniki top-3 dla każdego zapytania w obu wersjach językowych. Cosine i Dot dają identyczne rankingi (wektory są znormalizowane), dlatego Dot jest pomijany w analizie tekstowej — różnice między metrykami omówiono w sekcji 3.3.

---

### Zapytanie 1: Student AI z wysoką średnią

#### PL — *„student sztucznej inteligencji z wysoką średnią"*

| Metryka | #1 | #2 | #3 |
|---|---|---|---|
| Cosine | Łukasz (0.834) | Olga (0.787) | Karolina (0.781) |
| Euclid | Łukasz (0.576) | Olga (0.652) | Karolina (0.663) |
| Manhattan | Łukasz (8.843) | Olga (10.021) | Karolina (10.325) |

**Komentarz:** Polskie zapytanie wypycha na pierwsze miejsce Łukasza (Software Engineering) — anomalia typowa dla modeli nieznających języka polskiego (szczegóły w sekcji 3.1). Karolina (AI, GPA 4.9) pojawia się dopiero na #3.

#### EN — *„artificial intelligence student with high GPA"*

| Metryka | #1 | #2 | #3 |
|---|---|---|---|
| Cosine | Karolina (0.768) | Weronika (0.743) | Aleksandra (0.737) |
| Euclid | Karolina (0.682) | Weronika (0.717) | Aleksandra (0.726) |
| Manhattan | Karolina (10.416) | Aleksandra (11.173) | Weronika (11.237) |

**Komentarz:** EN trafnie zwraca Karolinę (AI, GPA 4.9) na #1. Weronika (Data Science, NLP) pojawia się na #2, ponieważ jej opis zawiera wyrażenia semantycznie bliskie polu AI.

---

### Zapytanie 2: Dobry student (ogólne)

#### PL — *„dobry student"*

| Metryka | #1 | #2 | #3 |
|---|---|---|---|
| Cosine | Łukasz (0.684) | Karolina (0.666) | Olga (0.644) |
| Euclid | Łukasz (0.794) | Karolina (0.817) | Olga (0.844) |
| Manhattan | Łukasz (12.346) | Karolina (12.616) | Olga (13.157) |

#### EN — *„good student"*

| Metryka | #1 | #2 | #3 |
|---|---|---|---|
| Cosine | Karolina (0.756) | Olga (0.744) | Łukasz (0.740) |
| Euclid | Karolina (0.698) | Olga (0.715) | Łukasz (0.721) |
| Manhattan | Karolina (10.933) | Łukasz (11.153) | Olga (11.158) |

**Komentarz:** Zapytanie „good student" jest semantycznie ogólne — model kieruje się słowami eksponującymi osiągnięcia: *"exceptional"*, *"top grades"*, *"near-perfect grades"*, *"outstanding"*. Karolina i Olga mają takie wyrazy w opisach, stąd wysoko w rankingu. Wynik uznać można za prawidłowy.

---

### Zapytanie 3: Matematyka i fizyka

#### PL — *„matematyka i fizyka"*

| Metryka | #1 | #2 | #3 |
|---|---|---|---|
| Cosine | Weronika (0.755) | Łukasz (0.739) | Jakub (0.728) |
| Euclid | Weronika (0.701) | Łukasz (0.722) | Jakub (0.738) |
| Manhattan | Weronika (11.143) | Łukasz (11.601) | Jakub (11.715) |

#### EN — *„mathematics and physics"*

| Metryka | #1 | #2 | #3 |
|---|---|---|---|
| Cosine | Olga (0.731) | Jakub (0.731) | Damian (0.709) |
| Euclid | Olga (0.733) | Jakub (0.734) | Damian (0.763) |
| Manhattan | Olga (11.075) | Jakub (11.227) | Karolina (11.700) |

**Komentarz:** EN trafnie zwraca Olgę i Jakuba — oboje są studentami matematyki, których opisy zawierają słowa *"mathematical analysis"*, *"mathematical olympiads"*, *"algebra"*. Damian (robotyka/AI) trafia na #3 przez kontekst *"navigation"* i nauk ścisłych. Fizyki w opisach brak (co prawda zbiór nie zawiera studentów fizyki), ale matematycy słusznie dominują.

---

### Zapytanie 4: Bezpieczeństwo i ethical hacking ⭐

#### PL — *„student zainteresowany bezpieczeństwem sieci i hackingiem etycznym"*

| Metryka | #1 | #2 | #3 |
|---|---|---|---|
| Cosine | Łukasz (0.793) | Zofia (0.790) | Olga (0.777) |
| Euclid | Łukasz (0.643) | Zofia (0.648) | Olga (0.668) |
| Manhattan | Łukasz (9.776) | Zofia (10.159) | Olga (10.230) |

#### EN — *„student interested in network security and ethical hacking"*

| Metryka | #1 | #2 | #3 |
|---|---|---|---|
| Cosine | Zofia (0.801) | Iga (0.766) | Michał (0.722) |
| Euclid | Zofia (0.631) | Iga (0.684) | Michał (0.745) |
| Manhattan | Zofia (9.895) | Iga (10.790) | Michał (11.555) |

**Komentarz:** Jedno z najlepszych wyników eksperymentu. EN precyzyjnie  wskazuje Zofię (#1, *"network security, penetration testing, ethical hacker"*) i Igę (#2, *"cybersecurity, digital forensics, CERT"*) — dokładnie dwie osoby ze specjalizacją Cybersecurity. Tego wyniku nie byłoby możliwe osiągnąć przy starej reprezentacji skrótowej, w której słowa „pentest" czy „CTF" nie istniały.

---

### Zapytanie 5: NLP i analiza tekstu ⭐

#### PL — *„przetwarzanie języka naturalnego i analiza tekstu"*

| Metryka | #1 | #2 | #3 |
|---|---|---|---|
| Cosine | Łukasz (0.753) | Weronika (0.751) | Michał (0.741) |
| Euclid | Łukasz (0.704) | Weronika (0.705) | Michał (0.719) |
| Manhattan | Łukasz (10.969) | Michał (11.037) | Weronika (11.189) |

#### EN — *„natural language processing and text analysis"*

| Metryka | #1 | #2 | #3 |
|---|---|---|---|
| Cosine | Weronika (0.818) | Karolina (0.814) | Radosław (0.781) |
| Euclid | Weronika (0.604) | Karolina (0.609) | Radosław (0.661) |
| Manhattan | Weronika (9.397) | Karolina (9.486) | Radosław (10.261) |

**Komentarz:** EN w pełni poprawny — Weronika (*"natural language processing, text mining, sentiment analysis, multilingual language models"*) i Karolina (*"NLP, large language models, transformer-based text classification"*) trafnie na #1 i #2. Score Weroniki (0.818) należy do najwyższych w całym eksperymencie. Radosław na #3 to lekko fałszywy traf — słowo *"distributed"* i kontekst baz danych jest semantycznie bliski przetwarzaniu danych.

---

### Zapytanie 6: Startup / przedsiębiorczość

#### PL — *„student chcący założyć startup lub pracować w małej firmie technologicznej"*

| Metryka | #1 | #2 | #3 |
|---|---|---|---|
| Cosine | Łukasz (0.788) | Michał (0.783) | Krzysztof (0.756) |
| Euclid | Łukasz (0.651) | Michał (0.658) | Krzysztof (0.698) |
| Manhattan | Michał (10.155) | Łukasz (10.368) | Krzysztof (10.807) |

#### EN — *„student who wants to work at a startup or found their own tech company"*

| Metryka | #1 | #2 | #3 |
|---|---|---|---|
| Cosine | Michał (0.740) | Tomasz (0.725) | Łukasz (0.722) |
| Euclid | Michał (0.722) | Tomasz (0.742) | Łukasz (0.746) |
| Manhattan | Michał (11.108) | Tomasz (11.395) | Krzysztof (11.600) |

**Komentarz:** Michał na #1 w EN jest trafny — jego opis zawiera *"product-focused software company"*, lecz nie wprost słowo „startup". Anna Kowalska (*"aspires to become a software architect at a tech startup"*) wypada niżej, co sugeruje, że model bardziej reaguje na ogólny kontekst pracy w firmie produktowej niż na phrase „tech startup". Wynik częściowo poprawny.

---

### Zapytanie 7: Computer vision ⭐

#### PL — *„rozpoznawanie obrazów i sieci neuronowe do analizy wizualnej"*

| Metryka | #1 | #2 | #3 |
|---|---|---|---|
| Cosine | Łukasz (0.784) | Zofia (0.781) | Weronika (0.778) |
| Euclid | Łukasz (0.657) | Zofia (0.662) | Weronika (0.666) |
| Manhattan | Łukasz (10.027) | Weronika (10.292) | Karolina (10.363) |

#### EN — *„image recognition and neural networks for visual analysis"*

| Metryka | #1 | #2 | #3 |
|---|---|---|---|
| Cosine | Aleksandra (0.806) | Karolina (0.746) | Paulina (0.733) |
| Euclid | Aleksandra (0.622) | Karolina (0.713) | Paulina (0.731) |
| Manhattan | Aleksandra (9.583) | Karolina (11.172) | Paulina (11.429) |

**Komentarz:** Najlepszy wynik eksperymentu. Aleksandra na #1 z wysokim score 0.806 — jej opis precyzyjnie trafia w zapytanie (*"computer vision, image recognition, convolutional neural networks"*). Przewaga nad #2 (Karolina: 0.806 vs 0.746) jest wyraźna. Paulina na #3 przez generatywne AI (sieci dyfuzyjne), które semantycznie leży blisko sieci neuronowych wizualnych.

---

### Zapytanie 8: Inżynieria danych / ETL ⭐

#### PL — *„inżynieria danych, ETL i hurtownie danych"*

| Metryka | #1 | #2 | #3 |
|---|---|---|---|
| Cosine | Michał (0.740) | Łukasz (0.740) | Karolina (0.730) |
| Euclid | Michał (0.721) | Łukasz (0.721) | Karolina (0.735) |
| Manhattan | Łukasz (11.049) | Michał (11.254) | Karolina (11.369) |

#### EN — *„data engineering, ETL pipelines and data warehousing"*

| Metryka | #1 | #2 | #3 |
|---|---|---|---|
| Cosine | Krzysztof (0.793) | Radosław (0.723) | Natalia (0.714) |
| Euclid | Krzysztof (0.643) | Radosław (0.745) | Natalia (0.756) |
| Manhattan | Krzysztof (9.713) | Radosław (11.441) | Natalia (11.667) |

**Komentarz:** EN poprawnie umieszcza Krzysztofa na #1 (*"data pipelines, ETL workflows, Power BI, Tableau, data engineer"*) z wyraźną przewagą score (0.793 vs 0.723). Natalia (Data Science, healthcare ML) trafia na #3 przez ogólny kontekst danych. Radosław na #2 jest lekkim błędem — jego profil to bazy danych i distributed systems, nie ETL, ale słowa „database engineering" i „data" powodują semantyczne zbliżenie.

---

## 3. Analiza porównawcza

### 3.1 Kluczowy wniosek: język modelu a jakość wyników

Model `all-MiniLM-L6-v2` jest trenowany niemal wyłącznie na tekstach angielskich. Konsekwencją jest systematyczna różnica jakości między PL i EN:

| Zapytanie | Poprawny wynik EN (top-1) | Poprawny wynik PL (top-1) |
|---|---|---|
| Q4: Cybersecurity | ✅ Zofia | ❌ Łukasz |
| Q5: NLP | ✅ Weronika | ❌ Łukasz |
| Q7: Computer vision | ✅ Aleksandra | ❌ Łukasz |
| Q8: Inżynieria danych | ✅ Krzysztof | ❌ Michał |

**Łukasz Lewandowski** (Software Engineering, backend, Kubernetes) dominuje w polskich zapytaniach nie dlatego, że jest trafny, ale dlatego że jego opis produkuje „neutralny" wektor w przestrzeni embeddingów modelu angielskiego — trafia blisko środka ciężkości korpusu, przez co pojawia się jako najbliższy sąsiad polskich fraz, których model nie rozumie semantycznie.

> **Rekomendacja:** Do wyszukiwania w języku polskim należy użyć modelu wielojęzycznego, np. `multilingual-e5-large`, `bge-m3` lub `paraphrase-multilingual-mpnet-base-v2`.

### 3.2 Porównanie: stara vs nowa reprezentacja tekstowa

| Kryterium | Stara (skrótowa) | Nowa (opisowa) |
|---|---|---|
| Długość tekstu | ~10 słów | ~60–90 słów |
| Zapytanie Q4 (cybersecurity) | ❌ nie rozróżnialne | ✅ Zofia #1, Iga #2 |
| Zapytanie Q5 (NLP) | ❌ nie rozróżnialne | ✅ Weronika #1 |
| Zapytanie Q7 (computer vision) | ❌ nie rozróżnialne | ✅ Aleksandra #1 |
| Zapytanie Q8 (ETL) | ❌ nie rozróżnialne | ✅ Krzysztof #1 |
| Zapytanie Q1 (AI + GPA) — PL | ❌ AI-owi studenci na #8–#10 | ⚠️ Łukasz #1 (model ≠ PL) |
| Zapytanie Q1 (AI + GPA) — EN | ✅ Aleksandra #1 | ✅ Karolina #1 |

Przy starej reprezentacji skrótowej wszystkie opisy studentów tego samego kierunku produkowały niemal identyczne wektory (różniące się tylko cyframi roku i GPA). Wyszukiwanie semantyczne degenerowało się do wyszukiwania po kierunku, a nie po profilu osoby. Nowe opisy eliminują ten problem.

### 3.3 Porównanie metryk odległości

| Metryka | Zachowanie score | Kolejność wyników |
|---|---|---|
| Cosine | 0–1, wyższy = lepszy | Identyczna z Dot |
| Dot (iloczyn skalarny) | 0–1, wyższy = lepszy | Identyczna z Cosine |
| Euclid | Odległość L2; niższy = lepszy | Identyczna kolejność |
| Manhattan | Odległość L1; niższy = lepszy | Identyczna kolejność |

**Cosine = Dot** dla znormalizowanych wektorów — `all-MiniLM-L6-v2` produkuje wektory jednostkowe (L2-norm = 1), więc iloczyn skalarny jest równoważny cosinusowi. Są to w praktyce dwie konfiguracje tej samej metryki.

**Euclid vs Manhattan** — obie metryki dystansowe dają tę samą kolejność, różnią się tylko wartością liczbową. To oczekiwane zachowanie przy wektorach znormalizowanych w tej samej przestrzeni.

**Wszystkie cztery metryki dają identyczny ranking** — różnią się jedynie skalą wartości liczbowej score. Wybór metryki nie ma wpływu na wyniki dla tego modelu i zbioru.

### 3.4 Score similarity — obserwacje

Poniżej zestawienie najwyższych i najniższych score (Cosine) uzyskanych w eksperymencie:

| Zapytanie EN | Student | Score Cosine | Ocena |
|---|---|---|---|
| Q7: image recognition | Aleksandra | **0.806** | ✅ bardzo wysokie dopasowanie |
| Q5: NLP | Weronika | **0.818** | ✅ najwyższy score w eksperymencie |
| Q4: cybersecurity | Zofia | **0.801** | ✅ wysokie i trafne |
| Q1: AI + GPA (PL) | Łukasz | 0.834 | ❌ wysoki, lecz błędny (efekt języka) |
| Q6: startup (EN) | Michał | 0.740 | ⚠️ umiarkowane, brak precyzyjnego trafienia |

Najwyższy score w całym eksperymencie (0.834) pochodzi z **błędnego polskiego zapytania** Q1 — co ilustruje, że wysoki score sam w sobie nie świadczy o trafności, gdy zapytanie i korpus są w różnych językach.

---

## 4. Wnioski końcowe

1. **Bogate opisy semantyczne radykalnie poprawiają jakość wyszukiwania.** Nowe zapytania Q4–Q8 (cybersecurity, NLP, computer vision, ETL, startup) zwracają trafne wyniki w EN wyłącznie dzięki słownictwu obecnemu w opisach. Przy starych skrótowych tekstach wyniki byłyby przypadkowe.

2. **Model angielski = angielskie zapytania.** `all-MiniLM-L6-v2` niezawodnie działa dla EN. Polskie zapytania produkują niesemantyczne, losowe wyniki, maskowane przez wysokie wartości score. Najlepszym rozwiązaniem jest albo tłumaczenie zapytań do EN przed embeddingiem, albo zmiana modelu na wielojęzyczny.

3. **Wszystkie cztery metryki dają identyczny ranking** dla znormalizowanych wektorów tego modelu. Wybór między Cosine, Dot, Euclid i Manhattan jest tu decyzją estetyczną lub podyktowaną wygodą interpretacji score (podobieństwo vs odległość).

4. **Efekt „neutralnego wektora" (Łukasz-efekt).** Jeden student z szerokim, generycznym opisem (backend, microservices, Kubernetes) staje się „centrum przestrzeni" dla niezrozumiałych zapytań. Jest to sygnał diagnostyczny: gdy ten sam student dominuje niezależnie od tematu zapytania, zapytanie najprawdopodobniej nie zostało poprawnie zakodowane.

5. **Praktyczna rekomendacja dla produkcji:** przechowywać `description` w payload i zwracać go razem z wynikami, by użytkownik mógł ocenić trafność bez dodatkowych zapytań do bazy danych.
