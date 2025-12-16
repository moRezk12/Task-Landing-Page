import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path : '' ,
    loadChildren : () => import('./features/landing-page/landing-page.routes').then(m => m.landing)
  },

  {
    path : '**' , redirectTo : ''
  }


];
