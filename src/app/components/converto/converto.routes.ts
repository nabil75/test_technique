import { Routes } from '@angular/router';


export const convertoRoutes: Routes = [
    { path: 'converto', 
      loadComponent: () => import('./converto.component').then(module => module.ConvertoComponent) 
    }
];
