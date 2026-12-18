import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { AuthenticationService } from './services/auth.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private auth: AuthenticationService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    const login = this.router.createUrlTree(['/login'], {queryParams: {returnUrl: state.url}});
    if (!this.auth.isUserLoggedIn()) { return login; }
    return this.auth.checkSession().pipe(map(() => true), catchError(() => {
      sessionStorage.removeItem('id');
      return of(login);
    }));
  }
}
