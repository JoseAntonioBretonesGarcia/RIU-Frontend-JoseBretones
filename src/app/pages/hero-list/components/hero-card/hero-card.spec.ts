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

  it('getInitials debería devolver las iniciales del nombre del héroe', () => {
    expect(component.getInitials('Spiderman')).toBe('S');
    expect(component.getInitials('Wonder Woman')).toBe('WW');
  });

  it('debería emitir el evento edit con el héroe al hacer click en editar', () => {
    // Arrange
    const editSpy = vi.fn();
    component.edit.subscribe(editSpy);
    const editButton = fixture.nativeElement.querySelector(
      'button[aria-label="Editar héroe"]',
    ) as HTMLButtonElement;

    // Act
    editButton.click();

    // Assert
    expect(editSpy).toHaveBeenCalledWith(mockHero);
  });

  it('debería emitir el evento delete con el héroe al hacer click en borrar', () => {
    // Arrange
    const deleteSpy = vi.fn();
    component.delete.subscribe(deleteSpy);
    const deleteButton = fixture.nativeElement.querySelector(
      'button[aria-label="Borrar héroe"]',
    ) as HTMLButtonElement;

    // Act
    deleteButton.click();

    // Assert
    expect(deleteSpy).toHaveBeenCalledWith(mockHero);
  });
});
