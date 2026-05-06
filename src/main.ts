import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
// Corregimos aquí: importamos AppComponent
import { AppComponent } from './app/app'; 

// Corregimos aquí: le decimos a Angular que arranque con AppComponent
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));