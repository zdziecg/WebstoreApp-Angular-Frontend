import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

@Injectable({providedIn: 'root'})
export class AuthenticationService {
  constructor(private http: HttpClient) {}

  login(username: string, password: string) {
    // Spring creates an HttpOnly session. Never persist the Basic credentials.
    const authorization = 'Basic ' + btoa(unescape(encodeURIComponent(username + ':' + password)));
    return this.http.get('/basicauth', {headers: {authorization}}).pipe(
      tap(() => sessionStorage.setItem('id', username))
    );
  }

  isUserLoggedIn() { return !!sessionStorage.getItem('id'); }

  checkSession() { return this.http.get('/basicauth'); }

  logout() {
    return this.http.post('/logout', {}).pipe(tap(() => sessionStorage.removeItem('id')));
  }
}
