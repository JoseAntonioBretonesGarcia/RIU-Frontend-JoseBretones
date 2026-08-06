export interface Hero {
  id: string;
  superhero: string;
  publisher: Publisher;
  alterEgo: string;
  firstAppearance: string;
  powers: string[];
  picture?: string;
}

export enum Publisher {
  DCComics = 'DC Comics',
  MarvelComics = 'Marvel Comics',
}
