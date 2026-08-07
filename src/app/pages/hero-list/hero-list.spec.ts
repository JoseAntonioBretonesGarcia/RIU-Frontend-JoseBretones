import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';

import { HeroList } from './hero-list';
import { HeroService } from '../../services/hero.service';

describe('HeroList', () => {
  let component: HeroList;
  let fixture: ComponentFixture<HeroList>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroList],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroList);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('pagedHeroes debería mostrar solo los primeros pageSize héroes', () => {
    // Arrange — HEROES_MOCK tiene 15 héroes, pageSize por defecto es 6

    // Act
    const result = component.pagedHeroes();

    // Assert
    expect(result).toHaveLength(6);
  });

  it('onPageChange debería avanzar a la siguiente página de resultados', () => {
    // Arrange
    const firstPage = component.pagedHeroes();

    // Act
    component.onPageChange({ pageIndex: 1, pageSize: 6, length: 15 });
    const secondPage = component.pagedHeroes();

    // Assert
    expect(secondPage).toHaveLength(6);
    expect(secondPage[0].id).not.toBe(firstPage[0].id);
  });

  it('onEditHero debería navegar a la ruta de edición del héroe', () => {
    // Arrange
    const navigateSpy = vi.spyOn(router, 'navigate');
    const hero = component.pagedHeroes()[0];

    // Act
    component.onEditHero(hero);

    // Assert
    expect(navigateSpy).toHaveBeenCalledWith(['heroes', hero.id, 'edit']);
  });

  it('onDeleteHero debería abrir el diálogo de confirmación con el nombre del héroe', () => {
    // Arrange
    const dialog = TestBed.inject(MatDialog);
    const openSpy = vi.spyOn(dialog, 'open').mockReturnValue({
      afterClosed: () => ({ subscribe: () => {} }),
    } as unknown as ReturnType<MatDialog['open']>);
    const hero = component.pagedHeroes()[0];

    // Act
    component.onDeleteHero(hero);

    // Assert
    expect(openSpy).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({
        data: expect.objectContaining({
          message: expect.stringContaining(hero.superhero),
        }),
      }),
    );
  });

  it('onDeleteHero debería borrar el héroe cuando se confirma el diálogo', async () => {
    // Arrange
    const dialog = TestBed.inject(MatDialog);
    vi.spyOn(dialog, 'open').mockReturnValue({
      afterClosed: () => of(true),
    } as unknown as ReturnType<MatDialog['open']>);
    const heroService = TestBed.inject(HeroService);
    const hero = component.pagedHeroes()[0];

    // Act
    component.onDeleteHero(hero);
    await new Promise((resolve) => setTimeout(resolve, 900));

    // Assert
    expect(heroService.getHeroById(hero.id)).toBeNull();
  });

  it('filteredHeroes debería actualizarse después del debounce al escribir en el buscador', async () => {
    // Arrange
    component.searchControl.setValue('man');

    // Act — esperamos más que los 300ms de debounceTime
    await new Promise((resolve) => setTimeout(resolve, 350));

    // Assert
    expect(component.filteredHeroes()).toHaveLength(8);
  });
});
