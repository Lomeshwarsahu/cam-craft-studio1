// import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
// import { provideRouter } from '@angular/router';

// import { routes } from './app.routes';
// import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
// import { importProvidersFrom } from '@angular/core';
// import { ReactiveFormsModule } from '@angular/forms';

// export const appConfig: ApplicationConfig = {
//   providers: [BrowserModule,
//     importProvidersFrom(ReactiveFormsModule),
//     provideZoneChangeDetection({ eventCoalescing: true }),
//      provideRouter(routes),
//       provideClientHydration(withEventReplay())
//     ]
// };

// import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';

// import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
// import { routes } from './app.routes';
// import { provideRouter } from '@angular/router';




// export const appConfig: ApplicationConfig = {
//   providers: [
//     importProvidersFrom(BrowserModule),
//     provideZoneChangeDetection({ eventCoalescing: true }),
//     provideRouter(routes),
//     provideClientHydration(withEventReplay())
//   ]
// };


import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import {  BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withHashLocation } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { BrowserAnimationsModule, provideAnimations, provideNoopAnimations } from '@angular/platform-browser/animations';
import { routes } from './app.routes';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import '@angular/localize/init';


export const appConfig: ApplicationConfig = {
  providers: [
    importProvidersFrom(BrowserModule,BrowserAnimationsModule,NgbModule),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideAnimations(),
    provideClientHydration(withEventReplay())
  ]
};
