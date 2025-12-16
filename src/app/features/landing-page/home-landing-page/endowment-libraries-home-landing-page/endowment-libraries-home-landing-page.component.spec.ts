import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EndowmentLibrariesHomeLandingPageComponent } from './endowment-libraries-home-landing-page.component';

describe('EndowmentLibrariesHomeLandingPageComponent', () => {
  let component: EndowmentLibrariesHomeLandingPageComponent;
  let fixture: ComponentFixture<EndowmentLibrariesHomeLandingPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EndowmentLibrariesHomeLandingPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EndowmentLibrariesHomeLandingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
