import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';

export default [
    {
        path: 'login',
        component: Login,
    },
    {
        path: 'register',
        component: Register,
    },
    {
        path: '',
        redirectTo: '/auth/login',
        pathMatch: 'full'
    }
] as Routes;