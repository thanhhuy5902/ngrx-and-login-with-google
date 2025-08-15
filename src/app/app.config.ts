import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import {characterReducer} from './ngrx/reducer/character.reducer';
import * as characterEffects from './ngrx/effects/character.effects';

import {provideHttpClient} from '@angular/common/http';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import {authReducer} from './ngrx/reducer/auth.reducer';
import * as authEffects from './ngrx/effects/auth.effects';
import {productReducer} from './ngrx/reducer/product.reducer';
import * as productEffects from './ngrx/effects/product.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideStore({
      character: characterReducer,
      auth: authReducer,
      product: productReducer,

    }),
    provideEffects(
      characterEffects,
      authEffects,
      productEffects
    ),
    provideFirebaseApp(() => initializeApp(
      {
        projectId: "buoi11-d5401",
        appId: "1:920769074822:web:30122d251f41e2618e2307",
        storageBucket: "buoi11-d5401.firebasestorage.app",
        apiKey: "AIzaSyDLsCP_H1IRpzOox5fJjlu1wdrnS4aA-y8",
        authDomain: "buoi11-d5401.firebaseapp.com",
        messagingSenderId: "920769074822"
      })),
    provideAuth(() => getAuth())
  ]
};
