import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Instructor } from '../instructor';
import { Router } from '@angular/router';

@Component({
  selector: 'app-upload-course',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './upload-course.html',
  styleUrl: './upload-course.css'
})
export class UploadCourse {
  course = {
    name: '',
    description: ''
  };
  successMessage = '';
  errorMessage = '';

  constructor(private instructorService: Instructor, private router: Router) { }

  uploadCourse() {
    this.instructorService.uploadCourse(this.course).subscribe({
      next: (res) => {
        this.successMessage = 'Course uploaded successfully!';
        this.router.navigate(['/instructor/dashboard']);
      },
      error: (err) => {
        this.errorMessage = err.error.message;
      }
    });
  }
}
