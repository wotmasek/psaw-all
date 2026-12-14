export type Film = {
    /** Ścieżka do plakatu filmu, np. 'covers/incepcja.jpg'. */
    plakat: string,
    /** Tytuł wyświetlany na karcie filmu. */
    tytul: string,
    /** Rok produkcji filmu. */
    rok_wydania: number,
    /** Ocena w skali od 1 do 10. */
    ocena: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
}

export type Ksiazka = {
    /** Ścieżka do okładki książki. */
    okladka: string,
    /** Tytuł książki. */
    tytul: string,
    /** Rok pierwszego wydania. */
    rok_wydania: number,
    /** Liczba stron w wybranej edycji. */
    liczba_stron: number
}

export type Utwor = {
    /** Tytuł utworu z tracklisty albumu. */
    tytul: string,
    /** Czas trwania utworu w sekundach. */
    czas_trwania: number
}

export type Album = {
    /** Ścieżka do okładki albumu. */
    okladka: string,
    /** Tytuł albumu. */
    tytul: string,
    /** Wykonawca lub zespół. */
    wykonawca: string,
    /** Gatunek muzyczny albumu. */
    gatunekL: string,
    /** Rok wydania albumu. */
    rok_wydania: number,
    /** Tracklista albumu, może być pusta. */
    utwory: Utwor[]
}
