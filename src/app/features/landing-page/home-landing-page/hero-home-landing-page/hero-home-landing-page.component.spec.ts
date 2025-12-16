import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroHomeLandingPageComponent } from './hero-home-landing-page.component';

describe('HeroHomeLandingPageComponent', () => {
  let component: HeroHomeLandingPageComponent;
  let fixture: ComponentFixture<HeroHomeLandingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroHomeLandingPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeroHomeLandingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
