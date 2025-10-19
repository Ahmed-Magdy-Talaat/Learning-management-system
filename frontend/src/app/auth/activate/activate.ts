import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth } from '../auth';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-activate',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './activate.html',
  styleUrl: './activate.css'
})
export class Activate {
  activationData = {
    activationToken: '',
    activationCode: ''
  };
  successMessage = '';
  errorMessage = '';

  constructor(
    private authService: Auth,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.route.queryParams.subscribe(params => {
      this.activationData.activationToken = params['token'];
    });
  }

  activate() {
    this.authService.activate(this.activationData).subscribe({
      next: (res) => {
        this.successMessage = res.message;
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        this.errorMessage = err.error.message;
      }
    });
  }
}
