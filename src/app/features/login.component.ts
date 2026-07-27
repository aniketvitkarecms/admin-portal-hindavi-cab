import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../core/auth.service';
@Component({
  selector: 'app-login',
  imports: [FormsModule],
  template: `<div class="login">
    <section>
      <div class="logo">H</div>
      <h1>Welcome back</h1>
      <p>Manage every part of your real estate business from one place.</p>
      <form (ngSubmit)="submit()">
        <div class="field">
          <label>Email address</label
          ><input type="email" name="email" [(ngModel)]="email" required />
        </div>
        <div class="field">
          <label>Password</label>
          <div class="password">
            <input
              [type]="show() ? 'text' : 'password'"
              name="password"
              [(ngModel)]="password"
              required
            /><button type="button" (click)="show.set(!show())">
              <i [class]="show() ? 'pi pi-eye-slash' : 'pi pi-eye'"></i>
            </button>
          </div>
        </div>
        @if (error()) {
          <p class="error">
            <i class="pi pi-exclamation-circle"></i> {{ error() }}
          </p>
        }
        <button class="submit">
          Sign in <i class="pi pi-arrow-right"></i>
        </button>
        <div class="hint">
          <b>Demo login</b><br />admin&#64;hindaviproperties.com / Admin&#64;123
        </div>
      </form>
    </section>
    <aside>
      <div>
        <span>HINDAVI PROPERTIES</span>
        <h2>Building trust.<br />Finding homes.</h2>
        <p>
          A thoughtfully designed administration workspace for Pune, Mumbai and
          Solapur.
        </p>
      </div>
    </aside>
  </div>`,
  styles: [
    `
      .login {
        min-height: 100vh;
        display: grid;
        grid-template-columns: minmax(400px, 42%) 1fr;
        background: white;
      }
      .login > section {
        display: flex;
        flex-direction: column;
        justify-content: center;
        max-width: 470px;
        width: 100%;
        margin: auto;
        padding: 45px;
      }
      .logo {
        width: 48px;
        height: 48px;
        border-radius: 14px;
        background: #c96d38;
        color: #fff;
        display: grid;
        place-items: center;
        font: 28px Georgia;
      }
      .login h1 {
        font-size: 32px;
        margin: 25px 0 8px;
        letter-spacing: -0.04em;
      }
      .login section > p {
        color: #68766f;
        margin: 0 0 30px;
        line-height: 1.6;
      }
      .field {
        margin-bottom: 17px;
      }
      .password {
        position: relative;
      }
      .password input {
        padding-right: 45px;
      }
      .password button {
        position: absolute;
        right: 7px;
        top: 7px;
        border: 0;
        background: none;
        padding: 7px;
        color: #68766f;
      }
      .submit {
        width: 100%;
        border: 0;
        background: #c96d38;
        color: #fff;
        border-radius: 10px;
        padding: 13px;
        font-weight: 700;
        display: flex;
        justify-content: center;
        gap: 10px;
        margin-top: 7px;
        cursor: pointer;
      }
      .error {
        color: #bd3f32 !important;
        background: #fff0ee;
        padding: 10px !important;
        border-radius: 8px;
        margin: 0 0 10px !important;
        font-size: 13px;
      }
      .hint {
        background: #f6f7f3;
        padding: 12px;
        margin-top: 20px;
        border-radius: 9px;
        font-size: 12px;
        color: #68766f;
        line-height: 1.7;
      }
      .login aside {
        margin: 18px;
        border-radius: 22px;
        background:
          linear-gradient(135deg, #17251fee, #17251fb9),
          url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80')
            center/cover;
        color: #fff;
        display: flex;
        align-items: flex-end;
        padding: 70px;
      }
      .login aside span {
        font-size: 11px;
        letter-spacing: 0.2em;
        color: #d69a74;
      }
      .login aside h2 {
        font: 52px/1.05 Georgia;
        margin: 15px 0;
      }
      .login aside p {
        color: #bbc8c1;
        max-width: 450px;
        line-height: 1.6;
      }
      @media (max-width: 800px) {
        .login {
          display: block;
        }
        .login aside {
          display: none;
        }
        .login > section {
          min-height: 100vh;
          padding: 28px;
        }
      }
    `,
  ],
})
export class LoginComponent {
  email = 'admin@hindaviproperties.com';
  password = 'Admin@123';
  show = signal(false);
  error = signal('');
  constructor(
    private auth: AuthService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}
  submit() {
    if (this.auth.login(this.email, this.password))
      this.router.navigateByUrl(
        this.route.snapshot.queryParamMap.get('returnUrl') || '/dashboard',
      );
    else this.error.set('Invalid email or password.');
  }
}



