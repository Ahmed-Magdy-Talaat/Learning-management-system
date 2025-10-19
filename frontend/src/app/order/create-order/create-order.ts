import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Order } from '../order';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-order',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './create-order.html',
  styleUrl: './create-order.css'
})
export class CreateOrder {
  order = {
    courseId: ''
  };
  successMessage = '';
  errorMessage = '';

  constructor(private orderService: Order, private router: Router) { }

  createOrder() {
    this.orderService.createOrder(this.order).subscribe({
      next: (res) => {
        this.successMessage = 'Order created successfully!';
        // Optionally, redirect to another page
        // this.router.navigate(['/']);
      },
      error: (err) => {
        this.errorMessage = err.error.message;
      }
    });
  }
}
