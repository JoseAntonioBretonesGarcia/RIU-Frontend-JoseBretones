import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { HeroForm } from './hero-form';
import { HeroService } from '../../services/hero.service';
import { Publisher } from '../../interfaces/hero.interface';

describe('HeroForm', () => {
  let component: HeroForm;
  let fixture: ComponentFixture<HeroForm>;
  let heroService: HeroService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroForm],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroForm);
    component = fixture.componentInstance;
    heroService = TestBed.inject(HeroService);
    router = TestBed.inject(Router);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('onSubmit debería crear un héroe nuevo y navegar a la lista', async () => {
    // Arrange
    component.model.set({
      superhero: 'Test Hero',
      alterEgo: 'Test Alter Ego',
      publisher: Publisher.MarvelComics,
      firstAppearance: 'Test Comics #1',
      powers: [],
    });
    const navigateSpy = vi.spyOn(router, 'navigate');
    const heroesBefore = heroService.getAllHeroes()().length;

    // Act
    component.onSubmit();
    await new Promise((resolve) => setTimeout(resolve, 900));

    // Assert
    expect(heroService.getAllHeroes()()).toHaveLength(heroesBefore + 1);
    expect(navigateSpy).toHaveBeenCalledWith(['/heroes']);
  });

  it('onFileSelected debería actualizar model().picture con la imagen leída', async () => {
    // Arrange
    const file = new File(['contenido'], 'foto.png', { type: 'image/png' });
    const input = document.createElement('input');
    Object.defineProperty(input, 'files', { value: [file] });
    const event = { target: input } as unknown as Event;

    // Act
    component.onFileSelected(event);
    await new Promise((resolve) => setTimeout(resolve, 50));

    // Assert
    expect(component.model().picture).toContain('data:image/png');
  });
});
