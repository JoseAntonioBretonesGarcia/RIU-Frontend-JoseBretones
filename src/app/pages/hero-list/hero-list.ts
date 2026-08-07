import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HeroService } from '../../services/hero.service';
import { MatPaginatorIntl, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { startWith, debounceTime, distinctUntilChanged } from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Hero } from '../../interfaces/hero.interface';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../../shared/confirm-dialog/confirm-dialog';
import { HeroCard } from './components/hero-card/hero-card';
import { LoadingService } from '../../shared/loading/loading.service';
import { NotificationService } from '../../shared/notification/notification.service';

function spanishPaginatorIntl(): MatPaginatorIntl {
  const intl = new MatPaginatorIntl();
  intl.itemsPerPageLabel = 'Héroes por página';
  intl.nextPageLabel = 'Página siguiente';
  intl.previousPageLabel = 'Página anterior';
  intl.firstPageLabel = 'Primera página';
  intl.lastPageLabel = 'Última página';
  return intl;
}

@Component({
  selector: 'app-hero-list',
  imports: [
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatPaginatorModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    HeroCard,
  ],
  providers: [{ provide: MatPaginatorIntl, useFactory: spanishPaginatorIntl }],
  templateUrl: './hero-list.html',
  styleUrl: './hero-list.scss',
})
export class HeroList {
  //Services
  private heroService = inject(HeroService);
  private router = inject(Router);

  //Controls
  searchControl = new FormControl('', { nonNullable: true });

  //Signals
  heroes = this.heroService.getAllHeroes();

  pageIndex = linkedSignal(() => {
    this.filteredHeroes();
    return 0;
  });

  pageSize = signal(6);

  pagedHeroes = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    return this.filteredHeroes().slice(start, start + this.pageSize());
  });

  searchTerm = toSignal(
    this.searchControl.valueChanges.pipe(startWith(''), debounceTime(300), distinctUntilChanged()),
    { initialValue: '' },
  );

  filteredHeroes = computed(() =>
    this.searchTerm() ? this.heroService.searchHeroes(this.searchTerm()) : this.heroes(),
  );

  //Dialog
  private dialog = inject(MatDialog);
  private loadingService = inject(LoadingService);
  private notificationService = inject(NotificationService);

  onPageChange(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  onEditHero(hero: Hero): void {
    this.router.navigate(['heroes', hero.id, 'edit']);
  }

  onDeleteHero(hero: Hero): void {
    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '420px',
      data: {
        title: 'Borrar héroe',
        message: `¿Seguro que quieres borrar a ${hero.superhero}?`,
      },
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (!confirmed) return;

      this.loadingService.wrap(async () => {
        await new Promise((resolve) => setTimeout(resolve, 800));
        this.heroService.deleteHero(hero.id);
      }).then(() => {
        this.notificationService.success('Héroe eliminado correctamente');
      });
    });
  }
}
