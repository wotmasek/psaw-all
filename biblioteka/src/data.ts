import type { Ksiazka, Film, Utwor, Album } from './types'

import posterIncepcja from './assets/film-incepcja.jpg'
import posterInterstellar from './assets/film-interstellar.jpg'
import posterParasit from './assets/film-parasit.png'
import okladkaLalka from './assets/book-lalka.jpg'
import okladkaSolaris from './assets/book-solaris.jpg'
import okladkaRok1984 from './assets/book-rok-1984.jpg'
import okladkaDarkSide from './assets/album-the-dark-side-of-the-moon.jpg'
import okladkaAbbeyRoad from './assets/album-abbey-road.jpg'
import okladkaMalomiasteczkowy from './assets/album-malomiasteczkowy.jpg'

export const filmy: Film[] = [
  { plakat: posterIncepcja, tytul: 'Incepcja', rok_wydania: 2010, ocena: 9 },
  { plakat: posterInterstellar, tytul: 'Interstellar', rok_wydania: 2014, ocena: 7 },
  { plakat: posterParasit, tytul: 'Parasit', rok_wydania: 2019, ocena: 8 },
]

export const ksiazki: Ksiazka[] = [
  { okladka: okladkaLalka, tytul: 'Lalka', rok_wydania: 1890, liczba_stron: 701 },
  { okladka: okladkaSolaris, tytul: 'Solaris', rok_wydania: 1961, liczba_stron: 229 },
  { okladka: okladkaRok1984, tytul: 'Rok 1984', rok_wydania: 1949, liczba_stron: 294 },
]

export const utworyDarkSide: Utwor[] = [
  { tytul: 'Speak to Me', czas_trwania: 65 },
  { tytul: 'Breathe (In the Air)', czas_trwania: 169 },
  { tytul: 'On the Run', czas_trwania: 225 },
  { tytul: 'Time', czas_trwania: 413 },
  { tytul: 'The Great Gig in the Sky', czas_trwania: 287 },
  { tytul: 'Money', czas_trwania: 382 },
  { tytul: 'Us and Them', czas_trwania: 469 },
  { tytul: 'Any Colour You Like', czas_trwania: 206 },
  { tytul: 'Brain Damage', czas_trwania: 226 },
  { tytul: 'Eclipse', czas_trwania: 132 },
]

export const utworyAbbeyRoad: Utwor[] = [
  { tytul: 'Come Together', czas_trwania: 259 },
  { tytul: 'Something', czas_trwania: 182 },
  { tytul: "Maxwell's Silver Hammer", czas_trwania: 207 },
  { tytul: 'Oh! Darling', czas_trwania: 207 },
  { tytul: "Octopus's Garden", czas_trwania: 171 },
  { tytul: "I Want You (She's So Heavy)", czas_trwania: 467 },
  { tytul: 'Here Comes the Sun', czas_trwania: 185 },
  { tytul: 'Because', czas_trwania: 165 },
  { tytul: 'You Never Give Me Your Money', czas_trwania: 243 },
  { tytul: 'Sun King', czas_trwania: 146 },
  { tytul: 'Mean Mr. Mustard', czas_trwania: 66 },
  { tytul: 'Polythene Pam', czas_trwania: 73 },
  { tytul: 'She Came In Through the Bathroom Window', czas_trwania: 118 },
  { tytul: 'Golden Slumbers', czas_trwania: 91 },
  { tytul: 'Carry That Weight', czas_trwania: 96 },
  { tytul: 'The End', czas_trwania: 125 },
  { tytul: 'Her Majesty', czas_trwania: 23 },
]

export const utworyMalomiasteczkowy: Utwor[] = [
  { tytul: 'Cantate Tutti', czas_trwania: 188 },
  { tytul: 'Dżins', czas_trwania: 311 },
  { tytul: 'Małomiasteczkowy', czas_trwania: 204 },
  { tytul: 'Najnowszy klip', czas_trwania: 230 },
  { tytul: 'Trofea', czas_trwania: 226 },
  { tytul: 'Nie ma fal', czas_trwania: 238 },
  { tytul: 'LIS', czas_trwania: 270 },
  { tytul: 'Co mówimy?', czas_trwania: 218 },
  { tytul: 'Nie kłami', czas_trwania: 195 },
  { tytul: 'Matylda', czas_trwania: 313 },
]

export const albumy: Album[] = [
  {
    okladka: okladkaDarkSide,
    tytul: 'The Dark Side of the Moon',
    wykonawca: 'Pink Floyd',
    gatunekL: 'progressive rock',
    rok_wydania: 1973,
    utwory: utworyDarkSide,
  },
  {
    okladka: okladkaAbbeyRoad,
    tytul: 'Abbey Road',
    wykonawca: 'The Beatles',
    gatunekL: 'rock',
    rok_wydania: 1969,
    utwory: utworyAbbeyRoad,
  },
  {
    okladka: okladkaMalomiasteczkowy,
    tytul: 'Małomiasteczkowy',
    wykonawca: 'Dawid Podsiadło',
    gatunekL: 'indie pop',
    rok_wydania: 2018,
    utwory: utworyMalomiasteczkowy,
  },
]
