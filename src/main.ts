import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
// kjfnjs
// import { bootstrapApplication } from '@angular/platform-browser';

// import { provideRouter, withHashLocation } from '@angular/router';
// import { routes } from './app/app.routes';
// import { provideHttpClient } from '@angular/common/http';
// import { provideAnimations } from '@angular/platform-browser/animations';
// import { appConfig } from './app/app.config';
// import { AppComponent } from './app/app.component';
// bootstrapApplication(AppComponent,{
//   providers: [
//     appConfig.providers,
//     provideRouter(routes,withHashLocation()),
//     provideHttpClient(),
//     provideAnimations(),
   
//   ],
 
// });

// import { bootstrapApplication } from '@angular/platform-browser';
// import { provideRouter, withHashLocation } from '@angular/router';
// import { provideHttpClient } from '@angular/common/http';
// import { provideAnimations } from '@angular/platform-browser/animations';
// import { appConfig } from './app/app.config';
// import { routes } from './app/app.routes';
// import { AppComponent } from './app/app.component';

// bootstrapApplication(AppComponent, {
//   providers: [
//     ...appConfig.providers,
//     provideRouter(routes, withHashLocation()),
//     provideHttpClient(),
//     provideAnimations(),
//   ],
// });




