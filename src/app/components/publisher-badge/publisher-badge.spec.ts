import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublisherBadge } from './publisher-badge';
import { Publisher } from '../../interfaces/hero.interface';

describe('PublisherBadge', () => {
  let component: PublisherBadge;
  let fixture: ComponentFixture<PublisherBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PublisherBadge],
    }).compileComponents();

    fixture = TestBed.createComponent(PublisherBadge);
    fixture.componentRef.setInput('publisher', Publisher.MarvelComics);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
