
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // Check if running in browser
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (!token) {
      router.navigate(['/login']);
      return false;
    }
    return true;
  }

  // SSR or non-browser environment
  return false;
};
