import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth } from '../auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  user = {
    name: '',
    email: '',
    password: ''
  };
  successMessage = '';
  errorMessage = '';

  constructor(private authService: Auth, private router: Router) { }

  register() {
    this.authService.register(this.user).subscribe({
      next: (res) => {
        this.successMessage = res.message;
        this.router.navigate(['/auth/activate']);
      },
      error: (err) => {
        this.errorMessage = err.error.message;
      }
    });
  }
}
