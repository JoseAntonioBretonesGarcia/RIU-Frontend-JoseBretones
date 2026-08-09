import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, Router } from '@angular/router';

import { HeroForm } from './hero-form';
import { HeroService } from '../../services/hero.service';
import { NotificationService } from '../../shared/notification/notification.service';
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

  it('onSubmit should create a new hero and navigate to the list', async () => {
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
    expect(component.heroForm().valid()).toBe(true);
    component.onSubmit();
    await new Promise((resolve) => setTimeout(resolve, 900));

    // Assert
    expect(heroService.getAllHeroes()()).toHaveLength(heroesBefore + 1);
    expect(navigateSpy).toHaveBeenCalledWith(['/heroes']);
  });

  it('onSubmit should not create the hero if the form has empty required fields', async () => {
    // Arrange — the default model in creation mode already has the required fields empty
    const navigateSpy = vi.spyOn(router, 'navigate');
    const heroesBefore = heroService.getAllHeroes()().length;

    // Act
    expect(component.heroForm().valid()).toBe(false);
    component.onSubmit();
    await new Promise((resolve) => setTimeout(resolve, 900));

    // Assert
    expect(heroService.getAllHeroes()()).toHaveLength(heroesBefore);
    expect(navigateSpy).not.toHaveBeenCalled();
  });

  it('onFileSelected should update model().picture with the read image', async () => {
    // Arrange
    const file = new File(['content'], 'photo.png', { type: 'image/png' });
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

describe('HeroForm in edit mode', () => {
  it('should preload the hero data matching the route id', async () => {
    // Arrange
    await TestBed.configureTestingModule({
      imports: [HeroForm],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: convertToParamMap({ id: '1' }) } },
        },
      ],
    }).compileComponents();

    const heroService = TestBed.inject(HeroService);
    const expectedHero = heroService.getHeroById('1');

    // Act
    const fixture = TestBed.createComponent(HeroForm);
    const component = fixture.componentInstance;
    await fixture.whenStable();

    // Assert
    expect(component.isEditMode).toBe(true);
    expect(component.model().superhero).toBe(expectedHero?.superhero);
    expect(component.model().alterEgo).toBe(expectedHero?.alterEgo);
  });
});

describe('HeroForm with a non-existent id in the URL', () => {
  it('should show an error and navigate back to the list instead of showing an empty form', async () => {
    // Arrange
    await TestBed.configureTestingModule({
      imports: [HeroForm],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { paramMap: convertToParamMap({ id: 'non-existent-id' }) } },
        },
      ],
    }).compileComponents();

    const router = TestBed.inject(Router);
    const notificationService = TestBed.inject(NotificationService);
    const navigateSpy = vi.spyOn(router, 'navigate');
    const errorSpy = vi.spyOn(notificationService, 'error');

    // Act
    const fixture = TestBed.createComponent(HeroForm);
    await fixture.whenStable();

    // Assert
    expect(errorSpy).toHaveBeenCalled();
    expect(navigateSpy).toHaveBeenCalledWith(['/heroes']);
  });
});
