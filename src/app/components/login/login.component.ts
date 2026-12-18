import { Component } from '@angular/core';
import { AuthenticationService } from '../../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  username = '';
  password = '';
  errorMessage = 'Invalid Credentials';
  invalidLogin = false;
  loginSuccess = false;

  constructor(private auth: AuthenticationService, private router: Router, private route: ActivatedRoute) {}

  handleLogin() {
    this.auth.login(this.username, this.password).subscribe(() => {
      this.loginSuccess = true;
      this.router.navigateByUrl(this.route.snapshot.queryParams.returnUrl || '/hello-world');
    }, () => {
      this.password = '';
      this.invalidLogin = true;
    });
  }
}
