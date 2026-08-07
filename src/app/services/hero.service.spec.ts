import { TestBed } from '@angular/core/testing';

import { HeroService } from './hero.service';
import { Hero, Publisher } from '../interfaces/hero.interface';

describe('HeroService', () => {
  let service: HeroService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HeroService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('searchHeroes should return heroes whose name contains the term, case-insensitively', () => {
    // Act — search in lowercase on purpose (mock names are uppercase), to exercise the case-insensitive behavior
    const result = service.searchHeroes('man');

    // Assert
    expect(result).toHaveLength(8);
    expect(result.map((hero) => hero.superhero)).toEqual(
      expect.arrayContaining([
        'SPIDERMAN',
        'SUPERMAN',
        'BATMAN',
        'IRON MAN',
        'WONDER WOMAN',
        'AQUAMAN',
        'ANT-MAN',
        'MANOLITO EL FUERTE',
      ]),
    );
  });

  it('getHeroById should return the hero with the given id', () => {
    // Arrange
    const hero = service.getAllHeroes()()[0];

    // Act
    const result = service.getHeroById(hero.id);

    // Assert
    expect(result).toEqual(hero);
  });

  it('getHeroById should return null when the id does not exist', () => {
    // Act
    const result = service.getHeroById('invalid-id-for-testing');

    // Assert
    expect(result).toBeNull();
  });

  it('addHero should add a new hero', () => {
    // Arrange
    const hero: Hero = {
      id: 'new-hero-id',
      superhero: 'New Hero',
      publisher: Publisher.DCComics,
      alterEgo: 'New Alter Ego',
      firstAppearance: 'New First Appearance',
      powers: ['New Power 1', 'New Power 2'],
    };

    // Act
    service.addHero(hero);

    // Assert
    const added = service.getAllHeroes()().find((h) => h.superhero === 'New Hero');
    expect(added).toBeDefined();
    expect(added?.id).not.toBe('new-hero-id');
  });

  it('updateHero should update an existing hero', () => {
    // Arrange
    const hero = service.getAllHeroes()()[0];
    const newAlterEgo = 'New Alter Ego';

    // Act
    service.updateHero({ ...hero, alterEgo: newAlterEgo });

    // Assert
    expect(service.getAllHeroes()()).toContainEqual({ ...hero, alterEgo: newAlterEgo });
  });

  it('deleteHero should delete an existing hero', () => {
    // Arrange
    const hero = service.getAllHeroes()()[0];

    // Act
    service.deleteHero(hero.id);

    // Assert
    expect(service.getAllHeroes()()).not.toContain(hero);
  });
});
