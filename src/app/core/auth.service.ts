import { Injectable, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
export type Permission='properties.view'|'properties.edit'|'content.manage'|'services.manage'|'resources.manage'|'leads.view'|'settings.manage';
export interface AdminUser{name:string;email:string;role:string;permissions:Permission[]}
const ADMIN:AdminUser={name:'Aniket Patil',email:'admin@hindaviproperties.com',role:'Super Admin',permissions:['properties.view','properties.edit','content.manage','services.manage','resources.manage','leads.view','settings.manage']};
@Injectable({providedIn:'root'}) export class AuthService{
 private readonly key='hindavi_admin_user'; private userState=signal<AdminUser|null>(this.read()); user=computed(()=>this.userState()); isAuthenticated=computed(()=>!!this.userState());
 constructor(private router:Router){}
 private read(){if(typeof localStorage==='undefined')return null;try{return JSON.parse(localStorage.getItem(this.key)||'null')}catch{return null}}
 login(email:string,password:string){if(email==='admin@hindaviproperties.com'&&password==='Admin@123'){this.userState.set(ADMIN);localStorage.setItem(this.key,JSON.stringify(ADMIN));return true}return false}
 logout(){this.userState.set(null);if(typeof localStorage!=='undefined')localStorage.removeItem(this.key);this.router.navigate(['/login'])}
 has(permission:string){return this.userState()?.permissions.includes(permission as Permission)??false}
}
