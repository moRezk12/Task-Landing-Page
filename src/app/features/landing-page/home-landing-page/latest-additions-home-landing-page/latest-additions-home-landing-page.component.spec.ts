import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LatestAdditionsHomeLandingPageComponent } from './latest-additions-home-landing-page.component';

describe('LatestAdditionsHomeLandingPageComponent', () => {
  let component: LatestAdditionsHomeLandingPageComponent;
  let fixture: ComponentFixture<LatestAdditionsHomeLandingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LatestAdditionsHomeLandingPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LatestAdditionsHomeLandingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
