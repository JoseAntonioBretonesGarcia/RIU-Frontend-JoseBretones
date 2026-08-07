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
});
