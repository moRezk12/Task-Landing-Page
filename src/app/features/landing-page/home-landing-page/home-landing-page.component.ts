import { Component } from '@angular/core';
import { FooterComponent } from "../../../layouts/footer/footer.component";
import { HeaderComponent } from "../../../layouts/header/header.component";
import { HeroHomeLandingPageComponent } from "./hero-home-landing-page/hero-home-landing-page.component";
import { ServiceHomeLandingPageComponent } from "./service-home-landing-page/service-home-landing-page.component";
import { LatestAdditionsHomeLandingPageComponent } from "./latest-additions-home-landing-page/latest-additions-home-landing-page.component";
import { EndowmentLibrariesHomeLandingPageComponent } from "./endowment-libraries-home-landing-page/endowment-libraries-home-landing-page.component";

@Component({
  selector: 'app-home-landing-page',
  imports: [FooterComponent, HeaderComponent, HeroHomeLandingPageComponent, ServiceHomeLandingPageComponent, LatestAdditionsHomeLandingPageComponent, EndowmentLibrariesHomeLandingPageComponent],
  templateUrl: './home-landing-page.component.html',
  styleUrl: './home-landing-page.component.css'
})
export class HomeLandingPageComponent {

}
