import { Component } from '@angular/core';
// Borramos la importación de RouterOutlet porque no lo estamos usando ahora
import { RegistroBanco } from './registro-banco/registro-banco'; 

@Component({
  selector: 'app-root',
  standalone: true,
  // Quitamos RouterOutlet de este arreglo de abajo:
  imports: [RegistroBanco], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'banco-digital';
}