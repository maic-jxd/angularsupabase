import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

interface IRegisterForm {
  email: FormControl<string | null>;
  password: FormControl<string | null>;
}

@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login.html',
  styles: ``,
})

export class Login {

  private formBuilder = inject(FormBuilder);
  private authService = inject(AuthService);

  private _router = inject(Router);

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

  async login() {
    if (this.form.invalid) return;

    try {
      const { error, data } = await this.authService.login({
        email: this.form.value.email ?? '',
        password: this.form.value.password ?? '',
      });

      if (error) {
        console.log('Error al iniciar sesión: ' + error.message)
        return
      }

      alert('Bienvenido');
      this._router.navigate(['/home/notes']);

    } catch (error) {
      console.log('Error al iniciar sesión: ' + error);
    }
  }

}
