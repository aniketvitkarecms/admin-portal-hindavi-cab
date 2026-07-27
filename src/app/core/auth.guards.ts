import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
export const authGuard:CanActivateFn=(_,state)=>{const a=inject(AuthService);return a.isAuthenticated()||inject(Router).createUrlTree(['/login'],{queryParams:{returnUrl:state.url}})};
export const guestGuard:CanActivateFn=()=>{const a=inject(AuthService);return !a.isAuthenticated()||inject(Router).createUrlTree(['/dashboard'])};
export const permissionGuard:CanActivateFn=(route)=>{const a=inject(AuthService);return a.has(route.data['permission'])||inject(Router).createUrlTree(['/dashboard'])};
