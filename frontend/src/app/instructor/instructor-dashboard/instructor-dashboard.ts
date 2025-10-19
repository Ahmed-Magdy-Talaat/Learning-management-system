import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Instructor } from '../instructor';
import { Auth } from '../../auth/auth';

@Component({
  selector: 'app-instructor-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './instructor-dashboard.html',
  styleUrl: './instructor-dashboard.css'
})
export class InstructorDashboard implements OnInit {
  courses: any[] = [];
  orders: any[] = [];
  user: any;

  constructor(
    private instructorService: Instructor,
    private authService: Auth
  ) { }

  ngOnInit(): void {
    this.authService.getProfile().subscribe({
      next: (res) => {
        this.user = res.user;
        this.instructorService.getInstructorCourses(this.user._id).subscribe({
          next: (res) => {
            this.courses = res.courses;
          },
          error: (err) => {
            console.error(err);
          }
        });
      },
      error: (err) => {
        console.error(err);
      }
    });

    this.instructorService.getInstructorOrders().subscribe({
      next: (res) => {
        this.orders = res.orders;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
