// import { bootstrapApplication } from '@angular/platform-browser';
// import { AppComponent } from './app/app.component';
// import { Routes } from '@angular/router';

// bootstrapApplication(AppComponent)
//   .catch((err) => console.error(err));


//   const routes: Routes = [
//     { path: 'converto',
//         loadComponent: () => import("./app/components/converto/converto.component").then(module => module.ConvertoComponent)
//     }
//   ];


import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';
import { AppComponent } from './app/app.component';

const routes: Routes = [
  {
    path: 'converto',
    loadComponent: () => import('./app/components/converto/converto.component').then(module => module.ConvertoComponent)
  },
];

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)],
}).catch((err) => console.error(err));