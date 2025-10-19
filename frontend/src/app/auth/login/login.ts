import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth } from '../auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  credentials = {
    email: '',
    password: ''
  };
  errorMessage = '';

  constructor(private authService: Auth, private router: Router) { }

  login() {
    this.authService.login(this.credentials).subscribe({
      next: () => {
        this.router.navigate(['/']); // Redirect to home page on successful login
      },
      error: (err) => {
        this.errorMessage = err.error.message;
      }
    });
  }
}
