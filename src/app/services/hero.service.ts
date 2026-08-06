import { Service, signal } from '@angular/core';
import { Hero } from '../interfaces/hero.interface';
import { HEROES_MOCK } from '../mocks/heroes.mock';

@Service()
export class HeroService {
  private heroes = signal<Hero[]>(HEROES_MOCK);

  getAllHeroes() {
    return this.heroes.asReadonly();
  }

  getHeroById(id: string): Hero | null {
    return this.heroes().find((hero) => hero.id === id) || null;
  }

  addHero(hero: Omit<Hero, 'id'>): void {
    this.heroes.set([...this.heroes(), { ...hero, id: crypto.randomUUID() }]);
  }

  updateHero(hero: Hero) {
    this.heroes.set(this.heroes().map((h) => (h.id === hero.id ? hero : h)));
  }

  deleteHero(id: string) {
    this.heroes.set(this.heroes().filter((hero) => hero.id !== id));
  }

  searchHeroes(term: string): Hero[] {
    if (!term) return this.heroes();
    return this.heroes().filter((hero) =>
      hero.superhero.toLowerCase().includes(term.toLowerCase()),
    );
  }
}
