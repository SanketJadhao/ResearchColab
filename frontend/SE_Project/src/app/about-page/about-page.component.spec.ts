import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AboutPageComponent } from './about-page.component';

describe('AboutPageComponent', () => {
  it('should explain both ways to start and lead to the projects', () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(AboutPageComponent);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelectorAll('.path')).toHaveLength(2);
    expect(page.querySelectorAll('.member')).toHaveLength(4);
    expect(page.querySelector('.intro a')?.getAttribute('href')).toBe('/explore');
  });
});
