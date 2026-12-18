import { Component } from '@angular/core';
import { AuthenticationService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout',
  templateUrl: './logout.component.html'
})
export class LogoutComponent {
  error = false;
  constructor(auth: AuthenticationService, router: Router) {
    auth.logout().subscribe(() => router.navigateByUrl('/products'), () => this.error = true);
  }
}
