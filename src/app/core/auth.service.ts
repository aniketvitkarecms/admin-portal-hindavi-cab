import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
export interface SessionUser { id: number; name: string; email: string; role: string; initials: string; }
@Injectable({providedIn:'root'})
export class AuthService {
  private readonly key='hindavi-session';
  user=signal<SessionUser|null>(this.restore());
  constructor(private router:Router){}
  login(email:string,password:string):boolean{
    if(email.toLowerCase()==='admin@hindavicabs.com'&&password==='Admin@123'){
      const user={id:1,name:'Arjun Sharma',email,role:'Super Admin',initials:'AS'};
      localStorage.setItem(this.key,JSON.stringify(user));this.user.set(user);return true;
    }
    return false;
  }
  logout(){localStorage.removeItem(this.key);this.user.set(null);this.router.navigateByUrl('/login');}
  isLoggedIn(){return !!this.user()}
  private restore(){try{return JSON.parse(localStorage.getItem(this.key)||'null')}catch{return null}}
}
