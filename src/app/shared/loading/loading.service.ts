import { Service, signal } from '@angular/core';

@Service()
export class LoadingService {
  private loading = signal(false);
  isLoading = this.loading.asReadonly();

  async wrap<T>(operation: () => Promise<T>): Promise<T> {
    this.loading.set(true);
    try {
      return await operation();
    } finally {
      this.loading.set(false);
    }
  }
}
