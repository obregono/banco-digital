import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

// --- VALIDADORES SÍNCRONOS ---
export function mayorDeEdadValidator(control: AbstractControl): ValidationErrors | null {
  const edad = control.value;
  if (edad !== null && edad !== '' && edad < 18) {
    return { menorDeEdad: true };
  }
  return null;
}

export function coincidirPasswordsValidator(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;
  if (password && confirmPassword && password !== confirmPassword) {
    return { passwordsNoCoinciden: true };
  }
  return null;
}

// --- VALIDADOR ASÍNCRONO (Simulación de API) ---
export function emailTomadoValidator(control: AbstractControl): Observable<ValidationErrors | null> {
  const email = control.value;
  const correosRegistrados = ['admin@banco.com', 'test@banco.com']; 
  
  return of(correosRegistrados.includes(email)).pipe(
    delay(1500), // Simulamos latencia de red
    map(estaTomado => estaTomado ? { emailTomado: true } : null)
  );
}

@Component({
  selector: 'app-registro-banco',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './registro-banco.html',
  styleUrl: './registro-banco.css'
})
export class RegistroBanco {
  registroForm: FormGroup;
  enviando: boolean = false;

  constructor(private fb: FormBuilder) {
    this.registroForm = this.fb.group({
      nombre: ['', Validators.required],
      // El validador asíncrono va como tercer argumento
      email: ['', [Validators.required, Validators.email], [emailTomadoValidator]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      edad: ['', [Validators.required, mayorDeEdadValidator]],
      terminos: [false, Validators.requiredTrue]
    }, { 
      validators: coincidirPasswordsValidator 
    });
  }

  onSubmit() {
    if (this.registroForm.valid) {
      this.enviando = true;
      
      // Simulación de envío a API
      setTimeout(() => {
        alert('¡Registro exitoso!');
        this.registroForm.reset();
        this.enviando = false;
      }, 2000);
    } else {
      this.registroForm.markAllAsTouched();
    }
  }
}