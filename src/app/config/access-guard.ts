import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

const routerInjection = () => inject(Router);

const authService = () => inject(AuthService);

export const accessGuard: CanActivateFn = async (route, state) => {
  const router = routerInjection();
  const response = await authService().session();

  const isAuthRoute = state.url.includes('/auth');

  if (response.data.session && isAuthRoute) {
    router.navigate(['/home']);
    return false;
  }

  if (!response.data.session && !isAuthRoute) {
    router.navigate(['/auth/login']);
    return false;
  }

  return true;
};

export const privateGuard: CanActivateFn = async () => {
  const router = routerInjection();
  const response = await authService().session();

  if (!response.data.session) {
    router.navigate(['/auth/login']);
    return false;
  }

  return true;
};

export const publicGuard: CanActivateFn = async () => {
  const router = routerInjection();
  const response = await authService().session();

  if (response.data.session) {
    router.navigate(['/home']);
    return false;
  }

  return true;
};
