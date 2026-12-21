export type Rating = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10

export interface Movie {
    image: string, 
    title: string, 
    year: string, 
    rating: Rating
}