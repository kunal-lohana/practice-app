export interface User {
    name: string,
    id: number,
    email: string,
    phone: string,
    username: string
}

export interface FormField {
    name: string,
    text: string,
    label: string
}

export type FormFields = FormField[];
export type Users = User[];

// types/movie.ts
export interface Movie {
  id: string
  original_title: string
  poster_path: string
  vote_average: number
  release_date: number
}
