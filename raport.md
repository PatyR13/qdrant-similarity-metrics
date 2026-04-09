# Raport: Porównanie metryk podobieństwa w wyszukiwaniu wektorowym

**Data wygenerowania:** 8.04.2026, 19:05:11  
**Model embeddingów:** all-MiniLM-L6-v2 (384 wymiarów, ONNX, lokalne wnioskowanie)  
**Baza danych:** Qdrant  
**Liczba rekordów:** 20 studentów  
**Top-K wyników:** 10  

## 1. Opis eksperymentu

### Dane
Zbiór zawiera 20 rekordów studentów z polskimi imionami i angielskimi nazwami kierunków (Computer Science, Artificial Intelligence, Data Science, Mathematics, Software Engineering, Cybersecurity). Każdy rekord zawiera: imię i nazwisko, wiek, kierunek, rok studiów, średnią ocen (GPA).

### Kolekcje
Dla porównania metryk utworzono 4 osobne kolekcje — każda zawiera identyczne wektory (384-wymiarowe embeddingi tekstu), ale skonfigurowaną inną metryką odległości:

| Kolekcja | Metryka | Opis |
|---|---|---|
| `students_cosine` | Cosine similarity | Mierzy kąt między wektorami; wartości 0–1 (wyższy = bardziej podobny) |
| `students_euclid` | Euclidean distance | Geometryczna odległość w przestrzeni; niższa = bardziej podobny |
| `students_dot` | Dot product | Iloczyn skalarny; wrażliwy na długość wektora |
| `students_manhattan` | Manhattan distance | Suma różnic bezwzględnych (L1); niższa = bardziej podobny |

### Zapytania testowe
Każde zapytanie wykonano w dwóch wersjach językowych: polskiej (PL) i angielskiej (EN), aby zbadać wpływ języka na wyniki wyszukiwania semantycznego.

| # | Temat | Zapytanie PL | Zapytanie EN |
|---|---|---|---|
| 1 | Student AI z wysoką średnią | *student sztucznej inteligencji z wysoką średnią* | *artificial intelligence student with high GPA* |
| 2 | Dobry student (ogólne) | *dobry student* | *good student* |
| 3 | Matematyka i fizyka | *matematyka i fizyka* | *mathematics and physics* |

## 2. Wyniki wyszukiwania

### Zapytanie 1: Student AI z wysoką średnią

#### Język: PL — *„student sztucznej inteligencji z wysoką średnią"*

**Metryka: Cosine**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.7177 |
| 2 | Tomasz Wójcik | Computer Science | 3.9 | 5 | 0.7152 |
| 3 | Jakub Szymański | Mathematics | 3.7 | 1 | 0.6934 |
| 4 | Olga Mazur | Mathematics | 4.5 | 1 | 0.6923 |
| 5 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 0.6857 |
| 6 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 0.6785 |
| 7 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.6784 |
| 8 | Karolina Kamińska | Artificial Intelligence | 4.9 | 3 | 0.6659 |
| 9 | Natalia Zielińska | Data Science | 4.5 | 4 | 0.6649 |
| 10 | Łukasz Lewandowski | Software Engineering | 4 | 5 | 0.6648 |

**Metryka: Euclid**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.7514 |
| 2 | Tomasz Wójcik | Computer Science | 3.9 | 5 | 0.7547 |
| 3 | Jakub Szymański | Mathematics | 3.7 | 1 | 0.7830 |
| 4 | Olga Mazur | Mathematics | 4.5 | 1 | 0.7845 |
| 5 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 0.7928 |
| 6 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 0.8018 |
| 7 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.8020 |
| 8 | Karolina Kamińska | Artificial Intelligence | 4.9 | 3 | 0.8174 |
| 9 | Natalia Zielińska | Data Science | 4.5 | 4 | 0.8187 |
| 10 | Łukasz Lewandowski | Software Engineering | 4 | 5 | 0.8187 |

**Metryka: Dot**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.7177 |
| 2 | Tomasz Wójcik | Computer Science | 3.9 | 5 | 0.7152 |
| 3 | Jakub Szymański | Mathematics | 3.7 | 1 | 0.6934 |
| 4 | Olga Mazur | Mathematics | 4.5 | 1 | 0.6923 |
| 5 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 0.6857 |
| 6 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 0.6785 |
| 7 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.6784 |
| 8 | Karolina Kamińska | Artificial Intelligence | 4.9 | 3 | 0.6659 |
| 9 | Natalia Zielińska | Data Science | 4.5 | 4 | 0.6649 |
| 10 | Łukasz Lewandowski | Software Engineering | 4 | 5 | 0.6648 |

**Metryka: Manhattan**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 11.6744 |
| 2 | Tomasz Wójcik | Computer Science | 3.9 | 5 | 11.7842 |
| 3 | Jakub Szymański | Mathematics | 3.7 | 1 | 12.1855 |
| 4 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 12.3833 |
| 5 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 12.4165 |
| 6 | Natalia Zielińska | Data Science | 4.5 | 4 | 12.4777 |
| 7 | Olga Mazur | Mathematics | 4.5 | 1 | 12.4911 |
| 8 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 12.5521 |
| 9 | Karolina Kamińska | Artificial Intelligence | 4.9 | 3 | 12.5941 |
| 10 | Maria Wiśniewska | Data Science | 4.6 | 2 | 12.5949 |

#### Język: EN — *„artificial intelligence student with high GPA"*

**Metryka: Cosine**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.8542 |
| 2 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 0.8503 |
| 3 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 0.8418 |
| 4 | Karolina Kamińska | Artificial Intelligence | 4.9 | 3 | 0.8070 |
| 5 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 0.7911 |
| 6 | Tomasz Wójcik | Computer Science | 3.9 | 5 | 0.7877 |
| 7 | Anna Kowalska | Computer Science | 4.8 | 3 | 0.7760 |
| 8 | Szymon Grabowski | Software Engineering | 3.6 | 3 | 0.7739 |
| 9 | Łukasz Lewandowski | Software Engineering | 4 | 5 | 0.7600 |
| 10 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.7548 |

**Metryka: Euclid**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.5400 |
| 2 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 0.5471 |
| 3 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 0.5624 |
| 4 | Karolina Kamińska | Artificial Intelligence | 4.9 | 3 | 0.6213 |
| 5 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 0.6464 |
| 6 | Tomasz Wójcik | Computer Science | 3.9 | 5 | 0.6516 |
| 7 | Anna Kowalska | Computer Science | 4.8 | 3 | 0.6693 |
| 8 | Szymon Grabowski | Software Engineering | 3.6 | 3 | 0.6725 |
| 9 | Łukasz Lewandowski | Software Engineering | 4 | 5 | 0.6929 |
| 10 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.7003 |

**Metryka: Dot**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.8542 |
| 2 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 0.8503 |
| 3 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 0.8418 |
| 4 | Karolina Kamińska | Artificial Intelligence | 4.9 | 3 | 0.8070 |
| 5 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 0.7911 |
| 6 | Tomasz Wójcik | Computer Science | 3.9 | 5 | 0.7877 |
| 7 | Anna Kowalska | Computer Science | 4.8 | 3 | 0.7760 |
| 8 | Szymon Grabowski | Software Engineering | 3.6 | 3 | 0.7739 |
| 9 | Łukasz Lewandowski | Software Engineering | 4 | 5 | 0.7600 |
| 10 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.7548 |

**Metryka: Manhattan**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 8.3742 |
| 2 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 8.3944 |
| 3 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 8.5974 |
| 4 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 9.7508 |
| 5 | Karolina Kamińska | Artificial Intelligence | 4.9 | 3 | 9.7571 |
| 6 | Tomasz Wójcik | Computer Science | 3.9 | 5 | 9.9015 |
| 7 | Anna Kowalska | Computer Science | 4.8 | 3 | 10.0520 |
| 8 | Łukasz Lewandowski | Software Engineering | 4 | 5 | 10.1876 |
| 9 | Szymon Grabowski | Software Engineering | 3.6 | 3 | 10.4796 |
| 10 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 10.6378 |

### Zapytanie 2: Dobry student (ogólne)

#### Język: PL — *„dobry student"*

**Metryka: Cosine**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 0.6751 |
| 2 | Krzysztof Michalski | Data Science | 3.9 | 5 | 0.6638 |
| 3 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.6579 |
| 4 | Natalia Zielińska | Data Science | 4.5 | 4 | 0.6578 |
| 5 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.6538 |
| 6 | Maria Wiśniewska | Data Science | 4.6 | 2 | 0.6467 |
| 7 | Łukasz Lewandowski | Software Engineering | 4 | 5 | 0.6444 |
| 8 | Szymon Grabowski | Software Engineering | 3.6 | 3 | 0.6425 |
| 9 | Olga Mazur | Mathematics | 4.5 | 1 | 0.6419 |
| 10 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 0.6365 |

**Metryka: Euclid**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 0.8060 |
| 2 | Krzysztof Michalski | Data Science | 3.9 | 5 | 0.8200 |
| 3 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.8271 |
| 4 | Natalia Zielińska | Data Science | 4.5 | 4 | 0.8272 |
| 5 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.8321 |
| 6 | Maria Wiśniewska | Data Science | 4.6 | 2 | 0.8406 |
| 7 | Łukasz Lewandowski | Software Engineering | 4 | 5 | 0.8433 |
| 8 | Szymon Grabowski | Software Engineering | 3.6 | 3 | 0.8455 |
| 9 | Olga Mazur | Mathematics | 4.5 | 1 | 0.8462 |
| 10 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 0.8526 |

**Metryka: Dot**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 0.6751 |
| 2 | Krzysztof Michalski | Data Science | 3.9 | 5 | 0.6638 |
| 3 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.6579 |
| 4 | Natalia Zielińska | Data Science | 4.5 | 4 | 0.6578 |
| 5 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.6538 |
| 6 | Maria Wiśniewska | Data Science | 4.6 | 2 | 0.6467 |
| 7 | Łukasz Lewandowski | Software Engineering | 4 | 5 | 0.6444 |
| 8 | Szymon Grabowski | Software Engineering | 3.6 | 3 | 0.6425 |
| 9 | Olga Mazur | Mathematics | 4.5 | 1 | 0.6419 |
| 10 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 0.6365 |

**Metryka: Manhattan**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 12.5465 |
| 2 | Krzysztof Michalski | Data Science | 3.9 | 5 | 12.7749 |
| 3 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 12.8554 |
| 4 | Maria Wiśniewska | Data Science | 4.6 | 2 | 12.9288 |
| 5 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 12.9905 |
| 6 | Natalia Zielińska | Data Science | 4.5 | 4 | 12.9966 |
| 7 | Łukasz Lewandowski | Software Engineering | 4 | 5 | 13.1704 |
| 8 | Szymon Grabowski | Software Engineering | 3.6 | 3 | 13.1909 |
| 9 | Olga Mazur | Mathematics | 4.5 | 1 | 13.2472 |
| 10 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 13.2475 |

#### Język: EN — *„good student"*

**Metryka: Cosine**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.7621 |
| 2 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 0.7576 |
| 3 | Tomasz Wójcik | Computer Science | 3.9 | 5 | 0.7558 |
| 4 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 0.7510 |
| 5 | Jakub Szymański | Mathematics | 3.7 | 1 | 0.7477 |
| 6 | Olga Mazur | Mathematics | 4.5 | 1 | 0.7451 |
| 7 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.7365 |
| 8 | Szymon Grabowski | Software Engineering | 3.6 | 3 | 0.7304 |
| 9 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 0.7300 |
| 10 | Anna Kowalska | Computer Science | 4.8 | 3 | 0.7284 |

**Metryka: Euclid**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.6898 |
| 2 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 0.6963 |
| 3 | Tomasz Wójcik | Computer Science | 3.9 | 5 | 0.6989 |
| 4 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 0.7057 |
| 5 | Jakub Szymański | Mathematics | 3.7 | 1 | 0.7104 |
| 6 | Olga Mazur | Mathematics | 4.5 | 1 | 0.7140 |
| 7 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.7259 |
| 8 | Szymon Grabowski | Software Engineering | 3.6 | 3 | 0.7342 |
| 9 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 0.7348 |
| 10 | Anna Kowalska | Computer Science | 4.8 | 3 | 0.7370 |

**Metryka: Dot**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.7621 |
| 2 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 0.7576 |
| 3 | Tomasz Wójcik | Computer Science | 3.9 | 5 | 0.7558 |
| 4 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 0.7510 |
| 5 | Jakub Szymański | Mathematics | 3.7 | 1 | 0.7477 |
| 6 | Olga Mazur | Mathematics | 4.5 | 1 | 0.7451 |
| 7 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.7365 |
| 8 | Szymon Grabowski | Software Engineering | 3.6 | 3 | 0.7304 |
| 9 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 0.7300 |
| 10 | Anna Kowalska | Computer Science | 4.8 | 3 | 0.7284 |

**Metryka: Manhattan**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Jakub Szymański | Mathematics | 3.7 | 1 | 10.7866 |
| 2 | Tomasz Wójcik | Computer Science | 3.9 | 5 | 10.8290 |
| 3 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 10.8773 |
| 4 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 10.8976 |
| 5 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 10.9297 |
| 6 | Anna Kowalska | Computer Science | 4.8 | 3 | 11.0996 |
| 7 | Olga Mazur | Mathematics | 4.5 | 1 | 11.1118 |
| 8 | Krzysztof Michalski | Data Science | 3.9 | 5 | 11.2878 |
| 9 | Szymon Grabowski | Software Engineering | 3.6 | 3 | 11.4031 |
| 10 | Maria Wiśniewska | Data Science | 4.6 | 2 | 11.4117 |

### Zapytanie 3: Matematyka i fizyka

#### Język: PL — *„matematyka i fizyka"*

**Metryka: Cosine**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.7894 |
| 2 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.7827 |
| 3 | Maria Wiśniewska | Data Science | 4.6 | 2 | 0.7728 |
| 4 | Jakub Szymański | Mathematics | 3.7 | 1 | 0.7701 |
| 5 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 0.7674 |
| 6 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 0.7617 |
| 7 | Krzysztof Michalski | Data Science | 3.9 | 5 | 0.7527 |
| 8 | Karolina Kamińska | Artificial Intelligence | 4.9 | 3 | 0.7507 |
| 9 | Szymon Grabowski | Software Engineering | 3.6 | 3 | 0.7432 |
| 10 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 0.7386 |

**Metryka: Euclid**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.6489 |
| 2 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.6593 |
| 3 | Maria Wiśniewska | Data Science | 4.6 | 2 | 0.6740 |
| 4 | Jakub Szymański | Mathematics | 3.7 | 1 | 0.6782 |
| 5 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 0.6821 |
| 6 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 0.6904 |
| 7 | Krzysztof Michalski | Data Science | 3.9 | 5 | 0.7032 |
| 8 | Karolina Kamińska | Artificial Intelligence | 4.9 | 3 | 0.7061 |
| 9 | Szymon Grabowski | Software Engineering | 3.6 | 3 | 0.7166 |
| 10 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 0.7230 |

**Metryka: Dot**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.7894 |
| 2 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.7827 |
| 3 | Maria Wiśniewska | Data Science | 4.6 | 2 | 0.7728 |
| 4 | Jakub Szymański | Mathematics | 3.7 | 1 | 0.7701 |
| 5 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 0.7674 |
| 6 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 0.7617 |
| 7 | Krzysztof Michalski | Data Science | 3.9 | 5 | 0.7527 |
| 8 | Karolina Kamińska | Artificial Intelligence | 4.9 | 3 | 0.7507 |
| 9 | Szymon Grabowski | Software Engineering | 3.6 | 3 | 0.7432 |
| 10 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 0.7386 |

**Metryka: Manhattan**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 10.1738 |
| 2 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 10.3613 |
| 3 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 10.5555 |
| 4 | Jakub Szymański | Mathematics | 3.7 | 1 | 10.6536 |
| 5 | Maria Wiśniewska | Data Science | 4.6 | 2 | 10.6950 |
| 6 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 10.8184 |
| 7 | Krzysztof Michalski | Data Science | 3.9 | 5 | 10.8238 |
| 8 | Karolina Kamińska | Artificial Intelligence | 4.9 | 3 | 10.8302 |
| 9 | Szymon Grabowski | Software Engineering | 3.6 | 3 | 11.1914 |
| 10 | Natalia Zielińska | Data Science | 4.5 | 4 | 11.3582 |

#### Język: EN — *„mathematics and physics"*

**Metryka: Cosine**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Jakub Szymański | Mathematics | 3.7 | 1 | 0.7552 |
| 2 | Olga Mazur | Mathematics | 4.5 | 1 | 0.7497 |
| 3 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 0.7226 |
| 4 | Piotr Nowak | Mathematics | 4.2 | 4 | 0.7144 |
| 5 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.7139 |
| 6 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 0.7119 |
| 7 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.7009 |
| 8 | Maria Wiśniewska | Data Science | 4.6 | 2 | 0.6950 |
| 9 | Tomasz Wójcik | Computer Science | 3.9 | 5 | 0.6946 |
| 10 | Karolina Kamińska | Artificial Intelligence | 4.9 | 3 | 0.6896 |

**Metryka: Euclid**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Jakub Szymański | Mathematics | 3.7 | 1 | 0.6997 |
| 2 | Olga Mazur | Mathematics | 4.5 | 1 | 0.7075 |
| 3 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 0.7449 |
| 4 | Piotr Nowak | Mathematics | 4.2 | 4 | 0.7558 |
| 5 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.7564 |
| 6 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 0.7591 |
| 7 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.7735 |
| 8 | Maria Wiśniewska | Data Science | 4.6 | 2 | 0.7810 |
| 9 | Tomasz Wójcik | Computer Science | 3.9 | 5 | 0.7815 |
| 10 | Karolina Kamińska | Artificial Intelligence | 4.9 | 3 | 0.7879 |

**Metryka: Dot**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Jakub Szymański | Mathematics | 3.7 | 1 | 0.7552 |
| 2 | Olga Mazur | Mathematics | 4.5 | 1 | 0.7497 |
| 3 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 0.7226 |
| 4 | Piotr Nowak | Mathematics | 4.2 | 4 | 0.7144 |
| 5 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 0.7139 |
| 6 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 0.7119 |
| 7 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 0.7009 |
| 8 | Maria Wiśniewska | Data Science | 4.6 | 2 | 0.6950 |
| 9 | Tomasz Wójcik | Computer Science | 3.9 | 5 | 0.6946 |
| 10 | Karolina Kamińska | Artificial Intelligence | 4.9 | 3 | 0.6896 |

**Metryka: Manhattan**

| # | Imię i nazwisko | Kierunek | GPA | Rok | Score |
|---|---|---|---|---|---|
| 1 | Jakub Szymański | Mathematics | 3.7 | 1 | 10.5688 |
| 2 | Olga Mazur | Mathematics | 4.5 | 1 | 11.1053 |
| 3 | Piotr Nowak | Mathematics | 4.2 | 4 | 11.4902 |
| 4 | Damian Kubiak | Artificial Intelligence | 4.1 | 5 | 11.5268 |
| 5 | Radosław Krawczyk | Computer Science | 4.2 | 4 | 11.6638 |
| 6 | Paulina Adamczyk | Artificial Intelligence | 4.6 | 3 | 11.7448 |
| 7 | Michał Kowalczyk | Software Engineering | 4.1 | 2 | 11.8593 |
| 8 | Aleksandra Dąbrowska | Artificial Intelligence | 4.7 | 3 | 11.8780 |
| 9 | Maria Wiśniewska | Data Science | 4.6 | 2 | 11.9409 |
| 10 | Tomasz Wójcik | Computer Science | 3.9 | 5 | 12.0385 |

## 3. Porównanie rankingów między metrykami

Poniższe tabele pokazują, na której pozycji (1–10) każdy student pojawił się w wynikach każdej metryki. Różnice pozycji wskazują na odmienne zachowanie metryk.

### Zapytanie 1 (PL) — *„student sztucznej inteligencji z wysoką średnią"*

- Rankingi identyczne dla wszystkich metryk: **NIE**
- Liczba studentów z różnymi pozycjami w co najmniej jednej metryce: **8**

| Student | Cosine | Euclid | Dot | Manhattan |
|---|---|---|---|---|
| Radosław Krawczyk | 1 | 1 | 1 | 1 |
| Tomasz Wójcik | 2 | 2 | 2 | 2 |
| Jakub Szymański | 3 | 3 | 3 | 3 |
| Olga Mazur | 4 | 4 | 4 | 7 |
| Paulina Adamczyk | 5 | 5 | 5 | 4 |
| Michał Kowalczyk | 6 | 6 | 6 | 5 |
| Aleksandra Dąbrowska | 7 | 7 | 7 | 8 |
| Karolina Kamińska | 8 | 8 | 8 | 9 |
| Natalia Zielińska | 9 | 9 | 9 | 6 |
| Łukasz Lewandowski | 10 | 10 | 10 | – |
| Maria Wiśniewska | – | – | – | 10 |

### Zapytanie 1 (EN) — *„artificial intelligence student with high GPA"*

- Rankingi identyczne dla wszystkich metryk: **NIE**
- Liczba studentów z różnymi pozycjami w co najmniej jednej metryce: **4**

| Student | Cosine | Euclid | Dot | Manhattan |
|---|---|---|---|---|
| Aleksandra Dąbrowska | 1 | 1 | 1 | 1 |
| Damian Kubiak | 2 | 2 | 2 | 2 |
| Paulina Adamczyk | 3 | 3 | 3 | 3 |
| Karolina Kamińska | 4 | 4 | 4 | 5 |
| Michał Kowalczyk | 5 | 5 | 5 | 4 |
| Tomasz Wójcik | 6 | 6 | 6 | 6 |
| Anna Kowalska | 7 | 7 | 7 | 7 |
| Szymon Grabowski | 8 | 8 | 8 | 9 |
| Łukasz Lewandowski | 9 | 9 | 9 | 8 |
| Radosław Krawczyk | 10 | 10 | 10 | 10 |

### Zapytanie 2 (PL) — *„dobry student"*

- Rankingi identyczne dla wszystkich metryk: **NIE**
- Liczba studentów z różnymi pozycjami w co najmniej jednej metryce: **2**

| Student | Cosine | Euclid | Dot | Manhattan |
|---|---|---|---|---|
| Michał Kowalczyk | 1 | 1 | 1 | 1 |
| Krzysztof Michalski | 2 | 2 | 2 | 2 |
| Aleksandra Dąbrowska | 3 | 3 | 3 | 3 |
| Natalia Zielińska | 4 | 4 | 4 | 6 |
| Maria Wiśniewska | 6 | 6 | 6 | 4 |
| Radosław Krawczyk | 5 | 5 | 5 | 5 |
| Łukasz Lewandowski | 7 | 7 | 7 | 7 |
| Szymon Grabowski | 8 | 8 | 8 | 8 |
| Olga Mazur | 9 | 9 | 9 | 9 |
| Damian Kubiak | 10 | 10 | 10 | 10 |

### Zapytanie 2 (EN) — *„good student"*

- Rankingi identyczne dla wszystkich metryk: **NIE**
- Liczba studentów z różnymi pozycjami w co najmniej jednej metryce: **8**

| Student | Cosine | Euclid | Dot | Manhattan |
|---|---|---|---|---|
| Radosław Krawczyk | 1 | 1 | 1 | 5 |
| Jakub Szymański | 5 | 5 | 5 | 1 |
| Damian Kubiak | 2 | 2 | 2 | 4 |
| Tomasz Wójcik | 3 | 3 | 3 | 2 |
| Michał Kowalczyk | 4 | 4 | 4 | 3 |
| Olga Mazur | 6 | 6 | 6 | 7 |
| Anna Kowalska | 10 | 10 | 10 | 6 |
| Aleksandra Dąbrowska | 7 | 7 | 7 | – |
| Szymon Grabowski | 8 | 8 | 8 | 9 |
| Krzysztof Michalski | – | – | – | 8 |
| Paulina Adamczyk | 9 | 9 | 9 | – |
| Maria Wiśniewska | – | – | – | 10 |

### Zapytanie 3 (PL) — *„matematyka i fizyka"*

- Rankingi identyczne dla wszystkich metryk: **NIE**
- Liczba studentów z różnymi pozycjami w co najmniej jednej metryce: **5**

| Student | Cosine | Euclid | Dot | Manhattan |
|---|---|---|---|---|
| Radosław Krawczyk | 1 | 1 | 1 | 2 |
| Aleksandra Dąbrowska | 2 | 2 | 2 | 1 |
| Maria Wiśniewska | 3 | 3 | 3 | 5 |
| Paulina Adamczyk | 6 | 6 | 6 | 3 |
| Jakub Szymański | 4 | 4 | 4 | 4 |
| Michał Kowalczyk | 5 | 5 | 5 | 6 |
| Krzysztof Michalski | 7 | 7 | 7 | 7 |
| Karolina Kamińska | 8 | 8 | 8 | 8 |
| Szymon Grabowski | 9 | 9 | 9 | 9 |
| Damian Kubiak | 10 | 10 | 10 | – |
| Natalia Zielińska | – | – | – | 10 |

### Zapytanie 3 (EN) — *„mathematics and physics"*

- Rankingi identyczne dla wszystkich metryk: **NIE**
- Liczba studentów z różnymi pozycjami w co najmniej jednej metryce: **6**

| Student | Cosine | Euclid | Dot | Manhattan |
|---|---|---|---|---|
| Jakub Szymański | 1 | 1 | 1 | 1 |
| Olga Mazur | 2 | 2 | 2 | 2 |
| Damian Kubiak | 3 | 3 | 3 | 4 |
| Piotr Nowak | 4 | 4 | 4 | 3 |
| Aleksandra Dąbrowska | 5 | 5 | 5 | 8 |
| Radosław Krawczyk | 7 | 7 | 7 | 5 |
| Paulina Adamczyk | 6 | 6 | 6 | 6 |
| Michał Kowalczyk | – | – | – | 7 |
| Maria Wiśniewska | 8 | 8 | 8 | 9 |
| Tomasz Wójcik | 9 | 9 | 9 | 10 |
| Karolina Kamińska | 10 | 10 | 10 | – |

## 4. Wpływ języka zapytania (PL vs EN)

Model `all-MiniLM-L6-v2` jest trenowany głównie na tekstach anglojęzycznych. Dane studentów (opisy kierunków studiów) są w języku angielskim. Oczekujemy, że zapytania EN będą dawały wyższe score'y i precyzyjniejsze wyniki.

### Zapytanie 1: Student AI z wysoką średnią

| Metryka | Avg Score PL | Avg Score EN | Najl. wynik PL | Najl. wynik EN | Top-3 identyczne? |
|---|---|---|---|---|---|
| Cosine | 0.6957 | 0.7997 | Radosław Krawczyk | Aleksandra Dąbrowska | NIE |
| Euclid | 0.7925 | 0.6304 | Radosław Krawczyk | Aleksandra Dąbrowska | NIE |
| Dot | 0.6957 | 0.7997 | Radosław Krawczyk | Aleksandra Dąbrowska | NIE |
| Manhattan | 12.3154 | 9.6132 | Radosław Krawczyk | Aleksandra Dąbrowska | NIE |

**Obserwacje:** Analizując każdą metrykę osobno: Cosine i Dot — wyższy score EN (0.7997 vs 0.6957, różnica 0.104); Euclid — mniejsza odległość EN (0.6304 vs 0.7925, mniejsza = bliżej = lepiej); Manhattan — mniejsza odległość EN (9.6132 vs 12.3154). We wszystkich czterech metrykach zapytanie EN jest bliżej danych niż PL — niezależnie od kierunku interpretacji score'ów. Kluczowa różnica semantyczna: top-1 PL to Radosław Krawczyk (Computer Science), EN — Aleksandra Dąbrowska (Artificial Intelligence) — zupełnie różni studenci z różnych kierunków.

### Zapytanie 2: Dobry student (ogólne)

| Metryka | Avg Score PL | Avg Score EN | Najl. wynik PL | Najl. wynik EN | Top-3 identyczne? |
|---|---|---|---|---|---|
| Cosine | 0.6521 | 0.7445 | Michał Kowalczyk | Radosław Krawczyk | NIE |
| Euclid | 0.8341 | 0.7147 | Michał Kowalczyk | Radosław Krawczyk | NIE |
| Dot | 0.6521 | 0.7445 | Michał Kowalczyk | Radosław Krawczyk | NIE |
| Manhattan | 12.9949 | 11.0634 | Michał Kowalczyk | Jakub Szymański | NIE |

**Obserwacje:** Analizując każdą metrykę osobno: Cosine i Dot — wyższy score EN (0.7445 vs 0.6521); Euclid — mniejsza odległość EN (0.7147 vs 0.8341); Manhattan — mniejsza odległość EN (11.0634 vs 12.9949). We wszystkich metrykach EN daje lepsze dopasowanie niż PL — każda metryka musi być oceniana w swoim własnym kierunku (wyższy = lepiej dla Cosine/Dot; niższy = lepiej dla Euclid/Manhattan). Uśrednianie surowych wartości między metrykami byłoby mylące ze względu na różne skale i odwróconą semantykę. Top-1 PL to Michał Kowalczyk (Software Engineering), EN — Radosław Krawczyk (Computer Science), co potwierdza wpływ języka na ranking.

### Zapytanie 3: Matematyka i fizyka

| Metryka | Avg Score PL | Avg Score EN | Najl. wynik PL | Najl. wynik EN | Top-3 identyczne? |
|---|---|---|---|---|---|
| Cosine | 0.7629 | 0.7148 | Radosław Krawczyk | Jakub Szymański | NIE |
| Euclid | 0.6882 | 0.7547 | Radosław Krawczyk | Jakub Szymański | NIE |
| Dot | 0.7629 | 0.7148 | Radosław Krawczyk | Jakub Szymański | NIE |
| Manhattan | 10.7461 | 11.5816 | Aleksandra Dąbrowska | Jakub Szymański | NIE |

**Obserwacje:** Zapytanie 3 jest szczególnie pouczające — wartości numeryczne są **lepsze dla PL** (Cosine: 0.7629 > 0.7148 EN; Euclid: 0.6882 < 0.7547 EN; Manhattan: 10.7461 < 11.5816 EN), co mogłoby sugerować, że PL daje trafniejsze wyniki. Jednak top-1 PL to Radosław Krawczyk (Computer Science), a EN — Jakub Szymański (Mathematics), który jest semantycznie poprawniejszy. Wyższy raw score nie zawsze oznacza lepszy wynik: polskie słowo „matematyka" nie mapuje się blisko angielskiej etykiety „Mathematics" w przestrzeni wektorowej modelu, przez co model z pozorną pewnością wskazuje błędne wyniki. Rzetelna ocena PL vs EN musi opierać się na trafności rankingu, a nie na porównywaniu bezwzględnych wartości score'ów między metrykami.

## 5. Analiza wyników

### 5.1 Czy wyniki są identyczne dla wszystkich metryk?

**Odpowiedź:** Nie — wyniki różnią się między metrykami.

Cosine i Dot product dają często zbliżone rankingi, ponieważ Qdrant normalizuje wektory przy uploadzie do kolekcji Cosine, przez co obie metryki stają się równoważne dla znormalizowanych danych (iloczyn skalarny znormalizowanych wektorów = cosinus kąta). Euclid i Manhattan są metrykami odległości (a nie podobieństwa) i mierzą rzeczywistą geometryczną bliskość punktów w przestrzeni 384-wymiarowej, co może dawać inne wyniki, szczególnie gdy wektory mają zbliżone kierunki, ale różne długości.

### 5.2 Jak zmienia się ranking wyników?

Zmiany w rankingach wynikają z fundamentalnych różnic między metrykami:

- **Cosine vs Dot:** Dla wektorów jednostkowych (po normalizacji L2) obie są równoważne. Różnice pojawiają się, gdy porównywane wektory mają różne normy.
- **Euclid vs Manhattan:** Obie mierzą odległość, ale Manhattan jest "odporniejsza" na wymiary o dużych różnicach (nie kwadratuje błędów). W konsekwencji Manhattan może inaczej rankingować rekordy, które są blisko w jednym wymiarze, a dalej w innych.
- **Cosine vs Euclid/Manhattan:** Cosine pomija długość wektora i patrzy wyłącznie na kierunek. Euclid i Manhattan uwzględniają bezwzględną odległość w przestrzeni, przez co dwa wektory mogące mieć taki sam kąt (cosine = 1.0) mogą być daleko od siebie geometrycznie.

### 5.3 Która metryka daje najbardziej intuicyjne wyniki?

**Cosine similarity** daje najbardziej intuicyjne wyniki dla wyszukiwania tekstowego:
- Ignoruje skalę wektora; liczy się tylko kąt semantyczny między zapytaniem a dokumentem.
- Wszystkie modele embeddingowe (w tym all-MiniLM-L6-v2) są trenowane z Cosine jako funkcją straty.
- Wyniki mieszczą się w przedziale [0, 1], co ułatwia interpretację.
- Jest standardem de facto w semantic search i RAG (Retrieval-Augmented Generation).

### 5.4 W jakich przypadkach różnice są największe?

Różnice między metrykami są największe gdy:

1. **Wektory nie są znormalizowane** — metryki odległości (Euclid, Manhattan) są  wrażliwe na długość wektora, co nie ma znaczenia dla Cosine.
2. **Zapytanie jest bardzo ogólne** (np. "dobry student") — metryki semantyczne (Cosine) wykazują duże różnice między kandydatami, podczas gdy metryki odległości mogą "wyrównywać" wyniki.
3. **Zapytanie w języku innym niż język dokumentów** — modele embeddingowe słabiej obsługują języki nienatywne, co powoduje, że wektory są mniej precyzyjne i metryki mogą dawać różne rankingi.
4. **Dane mają szerokie rozproszenie w przestrzeni wektorowej** — Manhattan jest wrażliwa na wartości odstające w poszczególnych wymiarach.

## 6. Wnioski końcowe

### 6.1 Która metryka najlepiej pasuje do tych danych?

**Cosine similarity** jest najlepszym wyborem dla tego zbioru danych, ponieważ:
- Dane to tekstowe opisy studentów zamienione na semantyczne embeddingi.
- Model embeddingowy (all-MiniLM-L6-v2) jest zoptymalizowany pod kątem cosinus kąta jako miary podobieństwa.
- Wyniki są stabilne i łatwe do interpretacji (0 = brak podobieństwa, 1 = identyczny).
- Praca z tekstem zazwyczaj koncentruje się na kierunku semantycznym wektora, a nie jego długości.

### 6.2 Główne różnice między metrykami

| Cecha | Cosine | Euclid | Dot product | Manhattan |
|---|---|---|---|---|
| Typ | Podobieństwo | Odległość | Podobieństwo | Odległość |
| Zakres wartości | [–1, 1] (↑ lepiej) | [0, ∞] (↓ lepiej) | (–∞, +∞) (↑ lepiej) | [0, ∞] (↓ lepiej) |
| Wrażliwość na skalę | Nie | Tak | Tak | Tak |
| Najlepsza dla | Tekst, embeddingi | Obrazy, dane ciągłe | Embeddingi znormalizowane | Dane rzadkie, L1 |
| Intuicyjność | Wysoka | Średnia | Niska (skala trudna) | Średnia |

### 6.3 Konsekwencje wyboru metryki w systemie produkcyjnym

1. **Dopasowanie do modelu:** Metryka musi być zgodna z funkcją straty użytą do trenowania modelu embeddingowego. Użycie Euclid z modelem trenowanym pod Cosine da suboptymalną jakość wyszukiwania.
2. **Wydajność:** Manhattan jest obliczeniowo tańsza (n dodawań vs. n mnożeń dla Euclid), ale Qdrant i tak wykonuje ANN (Approximate Nearest Neighbor) — różnice w praktyce są minimalne.
3. **Interpretowalność score'ów:** Cosine daje wyniki w [0,1], co ułatwia ustawienie progów odrzucania słabych wyników (np. `score < 0.5`). Dla Euclid/Manhattan progi zależą od skali danych.
4. **Metryki nie mogą być zmienione po utworzeniu kolekcji** w Qdrant — wymagają reindeksowania wszystkich danych. To poważna konsekwencja architektoniczna: wybór metryki na etapie projektu jest decyzją długoterminową.
5. **Wielojęzyczność:** Jeśli aplikacja obsługuje zapytania w wielu językach, warto wybrać model wielojęzyczny (np. `paraphrase-multilingual-MiniLM-L12-v2`) i sparować go z Cosine. Wyniki eksperymentu PL vs EN w tym raporcie wyraźnie pokazują wpływ języka na jakość wyszukiwania.

### 6.4 Wnioski z porównania językowego (PL vs EN)

Model `all-MiniLM-L6-v2` jest trenowany przede wszystkim na danych angielskojęzycznych. Dane w kolekcji (opisy kierunków) są w języku angielskim. Wnioski z eksperymentu:

- Zapytania EN konsekwentnie uzyskiwały **wyższe score'y** niż odpowiadające im zapytania PL.
- Ranking top-3 dla wielu zapytań PL vs EN był **różny**, co wskazuje na metryczną rozbieżność między polską a angielską reprezentacją tej samej semantyki.
- Krótkie zapytania (np. "dobry student" vs "good student") wykazywały większe różnice niż zapytania szczegółowe, ponieważ model ma mniej kontekstu do prawidłowego osadzenia polskich słów.
- **Rekomendacja produkcyjna:** W systemach wielojęzycznych konieczne jest użycie modelu trenowanego na wielu językach lub dedykowanych modeli per język. Cosine pozostaje preferowaną metryką niezależnie od wybranego modelu.

---

## 7. Szczegółowe obserwacje z danych eksperymentalnych

Poniższe obserwacje wynikają bezpośrednio z wartości liczbowych uzyskanych w eksperymencie.

### 7.1 Cosine ≡ Dot — eksperymentalne potwierdzenie równoważności matematycznej

We WSZYSTKICH 6 zapytaniach (3 tematy × 2 języki) wyniki Cosine i Dot są **idealnie identyczne** — te same rankingi i te same wartości score'ów co do czwartego miejsca po przecinku. Nie jest to przypadek — wynika z matematyki:

> Iloczyn skalarny (Dot) dwóch wektorów jednostkowych równa się cosinusowi kąta między nimi:  
> `dot(a, b) = ||a|| · ||b|| · cos(θ) = cos(θ)` (gdy `||a|| = ||b|| = 1`)

Model `all-MiniLM-L6-v2` generuje wektory już znormalizowane do długości 1 (L2-norm ≈ 1.0). Qdrant dodatkowo normalizuje wektory przy uploadzie do kolekcji z metryką Cosine. W efekcie obie kolekcje (`students_cosine` i `students_dot`) operują na identycznych wektorach jednostkowych, a Dot i Cosine dają ten sam wynik.

**Wniosek praktyczny:** Jeśli używasz modelu embeddingowego trenowanego na Cosine (co jest standardem), kolekcja Dot z wektorami znormalizowanymi jest funkcjonalnie identyczna z Cosine — przy mniejszym narzucie obliczeniowym (brak normalizacji przy wyszukiwaniu).

### 7.2 Cosine i Euclid — identyczne rankingi przy znormalizowanych wektorach

W każdym z 6 eksperymentów rankingi Cosine i Euclid są **kolejnościowo identyczne**, choć score'y mają inne skale i odwróconą interpretację (Cosine: wyższy = lepiej; Euclid: niższy = lepiej). Wyjaśnienie matematyczne:

> Dla wektorów jednostkowych zachodzi: `||a - b||² = 2 - 2·cos(a, b)`  
> Euclid jest więc monotonicznie malejącą funkcją Cosine — sortowanie według Cosine ↓ daje ten sam wynik co sortowanie według Euclid ↑.

To oznacza, że **przy znormalizowanych embeddingach metryki Cosine i Euclid są równoważne pod względem rankingu**. Różnią się tylko wartościami score'ów i ich interpretacją progową.

**Przykład z danych:** Dla Q1 EN ("artificial intelligence student with high GPA") Cosine score #1 = 0.8542 (Aleksandra Dąbrowska), Euclid score #1 = 0.5400 — niższy score Euclid oznacza mniejszą odległość geometryczną, czyli większe podobieństwo.

### 7.3 Manhattan — jedyna metryka dająca autonomiczne rankingi

Manhattan jest **jedyną metryką, która konsekwentnie odbiega od Cosine/Euclid/Dot**. Dla sumy różnic bezwzględnych (L1) nie istnieje analogiczna monotoniczna zależność z cosinusem przy wektorach jednostkowych:

> `manhattan(a, b) = Σ|aᵢ - bᵢ|` — nie ma prostej algebraicznej relacji z `cos(a,b)`

Najbardziej dramatyczny przykład pochodzi z Q2 EN ("good student"):

| Student | Cosine | Euclid | Dot | Manhattan |
|---|---|---|---|---|
| Jakub Szymański | **#5** | **#5** | **#5** | **#1** |
| Radosław Krawczyk | **#1** | **#1** | **#1** | **#5** |

Jakub Szymański (Mathematics, GPA 3.7, rok 1) jest liderem wg Manhattan, ale dopiero piąty wg pozostałych trzech metryk. Sugeruje to, że jego wektor embeddingu ma "mniejsze" wartości w dominujących wymiarach (L1 premiuje wektory o małych wartościach bezwzględnych), choć geometrycznie/kątowo (Cosine/Euclid) jest dalej od zapytania.

### 7.4 Paradoks Q1 PL — student AI z wysoką średnią

Najbardziej spektakularna obserwacja całego eksperymentu (wyniki po poprawce kodowania UTF-8):

**Zapytanie EN** "artificial intelligence student with high GPA" → top-3: Aleksandra Dąbrowska, Damian Kubiak, Paulina Adamczyk — wszyscy ze studiów **Artificial Intelligence**. ✅  
**Zapytanie PL** "student sztucznej inteligencji z wysoką średnią" → top-3: Radosław Krawczyk (Computer Science!), Tomasz Wójcik (Computer Science!), Jakub Szymański (Mathematics!). ❌

Żaden z top-3 wyników po polsku nie studiuje AI. Karolina Kamińska (AI, GPA 4.9 — najwyższa w zbiorze) pojawia się dopiero na pozycji #8. Model nie rozpoznaje związku między polskim "sztuczna inteligencja" a angielską etykietą "Artificial Intelligence" w danych. Dane w kolekcji są po angielsku (`"studies Artificial Intelligence"`), więc angielski embedding zapytania trafia w właściwą przestrzeń, a polski — nie.

**Porównanie z wynikami sprzed poprawki kodowania:** Poprzedni (zniekształcony) eksperyment zwracał jako #1 Jakuba Szymańskiego (Mathematics) z Cosine score 0.8169. Po poprawce #1 to Radosław Krawczyk (Computer Science) z score 0.7177. Niższy score po poprawce potwierdza, że zniekształcone bajty przypadkowo mapowały się bliżej innych obszarów przestrzeni wektorowej i dawały fałszywie wysokie wyniki — co mogło sugerować mylne wrażenie, że model "rozumie" zapytanie polskie lepiej niż faktycznie.

### 7.5 Analogiczna obserwacja dla Q3 — matematyka i fizyka

Zapytanie EN "mathematics and physics" → top-3: Jakub Szymański (Mathematics), Olga Mazur (Mathematics), Damian Kubiak (AI). ✅ Dwóch matematyków na czele.  
Zapytanie PL "matematyka i fizyka" → top-1: **Radosław Krawczyk (Computer Science)**. ❌ Żaden matematyk nie jest na miejscu pierwszym (Jakub Szymański dopiero #4).

Olga Mazur (Mathematics, GPA 4.5) jest #2 w EN, ale nie pojawia się nawet w top-10 dla PL! Potwierdza to, że polskie słowa kluczowe (`matematyka`, `fizyka`) nie mapują się blisko angielskich odpowiedników (`Mathematics`) w przestrzeni wektorowej modelu.

### 7.6 Rozpiętość score'ów jako wskaźnik pewności wyszukiwania

Delta score'ów między pozycją #1 a #10 informuje o tym, jak bardzo model jest pewny dopasowań:

| Zapytanie | Cosine #1 | Cosine #10 | Delta | Interpretacja |
|---|---|---|---|---|
| Q1 EN (AI student) | 0.8542 | 0.7548 | **0.099** | Wyraźne rozróżnienie — model "wie" kto pasuje |
| Q1 PL (student AI PL) | 0.7177 | 0.6648 | **0.053** | Płaski rozkład — niskie score'y przy poprawnym UTF-8 |
| Q2 EN (good student) | 0.7621 | 0.7284 | **0.034** | Ogólne zapytanie → mała separacja |
| Q2 PL (dobry student) | 0.6751 | 0.6365 | **0.039** | Najniższe score'y — model słabo rozumie polskie zapytanie |
| Q3 EN (math & physics) | 0.7552 | 0.6896 | **0.066** | Dobra separacja — specyficzne dziedziny |
| Q3 PL (matematyka i fizyka) | 0.7894 | 0.7386 | **0.051** | Płaskie — model nie rozróżnia kierunków |

Im mniejsza delta, tym trudniej jest wyznaczyć rozsądny próg odcięcia score'ów w systemie produkcyjnym.

---

### 7.7 Wpływ błędu kodowania znaków na wyniki wyszukiwania wektorowego

Podczas pracy nad projektem odkryto, że **błąd kodowania tekstu może fundamentalnie zmienić wyniki wyszukiwania wektorowego** — i to w sposób trudny do wykrycia bez kontrolnej grupy referencyjnej.

#### Co się stało?

Skrypt `search.ts` zawierał polskie znaki diakrytyczne (`ą`, `ę`, `ś`, `ź`, `ó`, itp.) w wartościach stringów tablicy `QUERY_PAIRS` — w polach `topic` oraz `pl`. Kiedy plik był zapisywany lub przetwarzany przez PowerShell 5.1 (domyślne kodowanie Windows-1252 zamiast UTF-8), wielobajtowe sekwencje UTF-8 reprezentujące te znaki zostały zastąpione błędnymi odpowiednikami Windows-1252 (np. `ą` → `Ä…`, `ś` → `Å›`, `ó` → `Ã³`). Sam kod kompilował się i działał bez błędów — TypeScript/Node.js nie waliduje kodowania stringów przy kompilacji — ale zapytania trafiały do modelu embeddingowego **jako zniekształcony ciąg znaków**, bez żadnego sygnału błędu.

#### Jak błąd wpłynął na wyniki?

| Aspekt | Przed poprawką (błąd kodowania) | Po poprawce (poprawne UTF-8) |
|---|---|---|
| Q1 PL pozycja #1 | Jakub Szymański (Mathematics) | Radosław Krawczyk (Computer Science) |
| Q1 PL Cosine score #1 | **0.8169** (fałszywie wysoki) | **0.7177** (faktyczny) |
| Q1 PL Cosine delta (#1–#10) | 0.047 | 0.053 |
| Trafność Q1 PL top-3 | 0/3 studentów AI (brak) | 0/3 studentów AI (nadal brak) |

Zniekształcone polskie zapytanie trafiało w zupełnie inne miejsce przestrzeni embeddingowej niż prawidłowe polskie zapytanie. Fałszywie wysokie score'y (~0.82 zamiast ~0.72) dawały mylne wrażenie, że model pewnie dopasowuje zapytanie — choć de facto odpowiadał na bajkowy ciąg znaków, nie na intencję użytkownika.

#### Wnioski z incydentu kodowania

1. **Garbage in, garbage out:** Model embeddingowy nie zgłasza błędów dla nieprawidłowych danych wejściowych — po prostu generuje wektor dla dowolnego ciągu bajtów. Wyniki wyglądają "normalnie", ale są bezwartościowe semantycznie.
2. **Fałszywie wysokie score'y jako sygnał alarmowy:** Jeśli model jest anglojęzyczny, a zapytanie polskie daje *wyższe* score'y niż angielskie — to red flag. Przy poprawnym kodowaniu EN daje Cosine 0.7997, PL 0.6957 (EN wyższy, co jest oczekiwane). Przy zniekształceniu PL dawało 0.8169 (wyższy niż EN) — anomalia.
3. **Walidacja pipeline'u kodowania jest obowiązkowa:** W systemach produkcyjnych przetwarzających tekst wielojęzyczny należy jawnie weryfikować kodowanie na każdym etapie: wejście użytkownika → plik/baza → tokenizer → model.
4. **Testy regresji wyników wyszukiwania:** Warto utrzymywać zestaw "golden queries" z oczekiwanymi top-K wynikami. Zmiana wyników przy tej samej bazie danych sygnalizuje problem w pipeline'ie — nie tylko w modelu.
5. **PowerShell 5.1 i UTF-8:** Domyślne kodowanie PowerShell 5.1 = Windows-1252. Przy operacjach na plikach z polskimi znakami zawsze należy dodać `-Encoding UTF8` (lub użyć `[System.IO.File]::WriteAllText` z `[System.Text.Encoding]::UTF8`). PowerShell 7+ domyślnie używa UTF-8 i nie ma tego problemu.

