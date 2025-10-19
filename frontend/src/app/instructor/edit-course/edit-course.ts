import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Instructor } from '../instructor';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-edit-course',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './edit-course.html',
  styleUrl: './edit-course.css'
})
export class EditCourse implements OnInit {
  course = {
    name: '',
    description: ''
  };
  successMessage = '';
  errorMessage = '';
  courseId: string = '';

  constructor(
    private instructorService: Instructor,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.courseId = this.route.snapshot.paramMap.get('id')!;
    // In a real app, you'd fetch the course data here
  }

  editCourse() {
    this.instructorService.editCourse(this.courseId, this.course).subscribe({
      next: (res) => {
        this.successMessage = 'Course updated successfully!';
        this.router.navigate(['/instructor/dashboard']);
      },
      error: (err) => {
        this.errorMessage = err.error.message;
      }
    });
  }
}
