import { Routes } from '@angular/router';


export const landing:Routes = [

  {
    path : '' ,
    redirectTo : 'home' ,
    pathMatch : 'full'
  },

  {
    path : 'home' ,
    loadComponent : () => import('./home-landing-page/home-landing-page.component').then(m => m.HomeLandingPageComponent)
  }

];
