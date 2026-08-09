import { computed, Service, signal } from '@angular/core';

@Service()
export class LoadingService {
  private activeRequests = signal(0);
  isLoading = computed(() => this.activeRequests() > 0);

  async wrap<T>(operation: () => Promise<T>): Promise<T> {
    this.activeRequests.update((count) => count + 1);
    try {
      return await operation();
    } finally {
      this.activeRequests.update((count) => count - 1);
    }
  }
}
