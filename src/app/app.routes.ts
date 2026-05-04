import { Routes } from '@angular/router';
import AUTH_ROUTES from './auth/auth-routing';
import HOME_ROUTES from './note/note-routing';
import { accessGuard } from './config/access-guard';

export const routes: Routes = [
    {
        path: 'auth',
        canActivate: [accessGuard],
        children: AUTH_ROUTES
    },
    {
        path: 'home',
        canActivate: [accessGuard],
        children: HOME_ROUTES
    },
    {
        path: '**',
        redirectTo: '/auth/login',
        pathMatch: 'full'
    }
];
