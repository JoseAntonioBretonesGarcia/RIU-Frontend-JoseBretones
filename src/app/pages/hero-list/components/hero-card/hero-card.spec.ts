import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroCard } from './hero-card';
import { Hero, Publisher } from '../../../../interfaces/hero.interface';

const mockHero: Hero = {
  id: '1',
  superhero: 'Spiderman',
  publisher: Publisher.MarvelComics,
  alterEgo: 'Peter Parker',
  firstAppearance: 'Amazing Fantasy #15 (1962)',
  powers: ['Sentido arácnido'],
};

describe('HeroCard', () => {
  let component: HeroCard;
  let fixture: ComponentFixture<HeroCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroCard],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroCard);
    fixture.componentRef.setInput('hero', mockHero);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
