import { TestBed } from '@angular/core/testing';

import { LoadingService } from './loading.service';

describe('LoadingService', () => {
  let service: LoadingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoadingService);
  });

  it('should start with isLoading false', () => {
    expect(service.isLoading()).toBe(false);
  });

  it('wrap should set isLoading true during the operation and false after', async () => {
    let loadingDuringOperation = false;

    const result = await service.wrap(async () => {
      loadingDuringOperation = service.isLoading();
      return 'done';
    });

    expect(loadingDuringOperation).toBe(true);
    expect(service.isLoading()).toBe(false);
    expect(result).toBe('done');
  });

  it('isLoading should remain true if another concurrent operation is still active', async () => {
    // Arrange — two operations running at once, the first resolves before the second
    let resolveSecond!: () => void;
    const first = service.wrap(() => new Promise((resolve) => setTimeout(resolve, 10)));
    const second = service.wrap(() => new Promise<void>((resolve) => (resolveSecond = resolve)));

    // Act
    await first;

    // Assert — the first one finished, but the second one is still active
    expect(service.isLoading()).toBe(true);

    resolveSecond();
    await second;

    expect(service.isLoading()).toBe(false);
  });
});
