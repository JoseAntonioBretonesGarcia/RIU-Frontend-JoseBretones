import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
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

  it('pagedHeroes should show only the first pageSize heroes', () => {
    // Arrange — HEROES_MOCK has 15 heroes, default pageSize is 6

    // Act
    const result = component.pagedHeroes();

    // Assert
    expect(result).toHaveLength(6);
  });

  it('onPageChange should advance to the next page of results', () => {
    // Arrange
    const firstPage = component.pagedHeroes();

    // Act
    component.onPageChange({ pageIndex: 1, pageSize: 6, length: 15 });
    const secondPage = component.pagedHeroes();

    // Assert
    expect(secondPage).toHaveLength(6);
    expect(secondPage[0].id).not.toBe(firstPage[0].id);
  });

  it('onEditHero should navigate to the hero edit route', () => {
    // Arrange
    const navigateSpy = vi.spyOn(router, 'navigate');
    const hero = component.pagedHeroes()[0];

    // Act
    component.onEditHero(hero);

    // Assert
    expect(navigateSpy).toHaveBeenCalledWith(['heroes', hero.id, 'edit']);
  });

  it('onDeleteHero should open the confirmation dialog with the hero name', () => {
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

  it('onDeleteHero should delete the hero when the dialog is confirmed', async () => {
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

  it('filteredHeroes should update after the debounce when typing in the search box', async () => {
    // Arrange
    component.searchControl.setValue('man');

    // Act — wait longer than the 300ms debounceTime
    await new Promise((resolve) => setTimeout(resolve, 350));

    // Assert
    expect(component.filteredHeroes()).toHaveLength(8);
  });

  it('the visual mat-paginator should reset to page 0 when filtering while on a later page', async () => {
    // Arrange — simulate the user clicking "next page" on the real paginator instead of
    // calling onPageChange() directly, so the MatPaginator's internal state (what's shown
    // on screen) is genuinely on page 1.
    const paginator = fixture.debugElement.query(By.directive(MatPaginator))
      .componentInstance as MatPaginator;
    paginator.nextPage();
    fixture.detectChanges();
    expect(paginator.pageIndex).toBe(1);

    // Act
    component.searchControl.setValue('man');
    await new Promise((resolve) => setTimeout(resolve, 350));
    fixture.detectChanges();

    // Assert
    expect(component.pageIndex()).toBe(0);
    expect(paginator.pageIndex).toBe(0);
  });
});
