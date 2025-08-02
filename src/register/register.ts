import { Component } from '@angular/core';
import { AuthService } from '../app/services/auth.service';
import { Route, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  username = '';
  password = '';
  error = '';
  success = '';

  constructor (private authService : AuthService, private router : Router)
  {
  }

  register() {
  this.error = '';
  this.success = '';

  this.authService.register(this.username, this.password).subscribe({
    next: () => {
      this.success = 'Registered successfully. Redirecting to login...';
      setTimeout(() => this.router.navigate(['/']), 2000);
    },
    error: (err: any) => {
      if (typeof err.error === 'string') {
        this.error = err.error;
      } else if (err.error?.message) {
        this.error = err.error.message;
      } else {
        this.error = 'Registration failed. Please try again.';
      }
    }
  });
}


}
