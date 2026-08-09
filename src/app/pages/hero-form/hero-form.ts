import { Component, inject, signal } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { form, FormField, required, submit } from '@angular/forms/signals';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Hero, Publisher } from '../../interfaces/hero.interface';
import { HeroService } from '../../services/hero.service';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { LoadingService } from '../../shared/loading/loading.service';
import { PublisherBadge } from '../../components/publisher-badge/publisher-badge';
import { UppercaseDirective } from '../../shared/directives/uppercase.directive';
import { NotificationService } from '../../shared/notification/notification.service';

@Component({
  selector: 'app-hero-form',
  imports: [
    FormField,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    UpperCasePipe,
    PublisherBadge,
    UppercaseDirective,
  ],
  templateUrl: './hero-form.html',
  styleUrl: './hero-form.scss',
})
export class HeroForm {
  private route = inject(ActivatedRoute);
  private heroId = this.route.snapshot.paramMap.get('id');
  isEditMode = !!this.heroId;

  //Services
  private heroService = inject(HeroService);
  private router = inject(Router);
  private loadingService = inject(LoadingService);
  private notificationService = inject(NotificationService);

  private existingHero = this.heroId ? this.heroService.getHeroById(this.heroId) : null;

  model = signal<Omit<Hero, 'id'>>(this.existingHero ?? this.emptyHero());

  constructor() {
    if (this.heroId && !this.existingHero) {
      this.notificationService.error('No se encontró el héroe solicitado');
      this.router.navigate(['/heroes']);
    }
  }

  publishers = Object.values(Publisher);

  heroForm = form(this.model, (schema) => {
    required(schema.superhero, { message: 'El nombre del héroe es obligatorio' });
    required(schema.alterEgo, { message: 'El alter ego es obligatorio' });
    required(schema.firstAppearance, { message: 'La primera aparición es obligatoria' });
  });

  private emptyHero(): Omit<Hero, 'id'> {
    return {
      superhero: '',
      publisher: Publisher.MarvelComics,
      alterEgo: '',
      firstAppearance: '',
      powers: [],
    };
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.model.update((hero) => ({ ...hero, picture: reader.result as string }));
    };
    reader.readAsDataURL(file);
  }

  onSubmit(): void {
    submit(this.heroForm, async () => {
      await this.loadingService.wrap(async () => {
        await new Promise((resolve) => setTimeout(resolve, 800));
        if (this.isEditMode && this.heroId) {
          this.heroService.updateHero({ id: this.heroId, ...this.model() });
        } else {
          this.heroService.addHero(this.model());
        }
      });

      this.notificationService.success(
        this.isEditMode ? 'Héroe actualizado correctamente' : 'Nuevo héroe creado correctamente',
      );
      this.router.navigate(['/heroes']);
    });
  }
}
