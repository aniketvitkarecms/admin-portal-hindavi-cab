import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/auth.guard';
export const routes:Routes=[{path:'login',canActivate:[guestGuard],loadComponent:()=>import('./features/login.component').then(m=>m.LoginComponent)},{path:'',canActivate:[authGuard],loadComponent:()=>import('./features/cab-portal.component').then(m=>m.CabPortalComponent)},{path:'**',redirectTo:''}];
