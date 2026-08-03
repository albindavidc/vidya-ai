import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';
import { AuthStore } from '../auth/store/auth.store';
import { inject } from '@angular/core';
import { Role } from '../auth/models/auth.models';

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authStore = inject(AuthStore);
  const router = inject(Router);

  if (authStore.loading()) {
    return false;
  }

  const user = authStore.user();
  if (!user) {
    return router.createUrlTree(['/login']);
  }

  const requiredRoles = route.data['roles'] as Role[];
  if (requiredRoles.length > 0 && !requiredRoles.includes(user.role)) {
    return router.createUrlTree(['/unauthorized']);
  }

  return true;
};
