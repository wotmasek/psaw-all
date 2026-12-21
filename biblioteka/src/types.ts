export type Film = {
    plakat: string,
    tytul: string,
    rok_wydania: number,
    ocena: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
}

export type Ksiazka = {
    okladka: string,
    tytul: string,
    rok_wydania: number,
    liczba_stron: number
}

export type Utwor = {
    tytul: string,
    czas_trwania: number
}

export type Album = {
    okladka: string,
    tytul: string,
    wykonawca: string,
    gatunekL: string,
    rok_wydania: number,
    utwory: Utwor[]
}
