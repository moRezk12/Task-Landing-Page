import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceHomeLandingPageComponent } from './service-home-landing-page.component';

describe('ServiceHomeLandingPageComponent', () => {
  let component: ServiceHomeLandingPageComponent;
  let fixture: ComponentFixture<ServiceHomeLandingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceHomeLandingPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceHomeLandingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
