import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

interface IRegisterForm {
  email: FormControl<string | null>;
  password: FormControl<string | null>;
}

@Component({
  selector: 'app-register',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './register.html',
  styles: ``,
})

export class Register {
  private formBuilder = inject(FormBuilder);
  private authService = inject(AuthService);

  form = this.formBuilder.group<IRegisterForm>({
    email: this.formBuilder.control(null, [
      Validators.required,
      Validators.email
    ]),
    password: this.formBuilder.control(null, [
      Validators.required,
      Validators.minLength(6)
    ])
  });

  async register() {
    if (this.form.invalid) return;

    try {
      const response = await this.authService.register({
        email: this.form.value.email ?? '',
        password: this.form.value.password ?? '',
      });

      if (!response.error) {
        alert('Registro exitoso. Revisa tu correo para confirmar.');
      }

    } catch (error) {
      console.log('Error al registrarse: ' + error);
    }

    this.form.reset();
  }

}
