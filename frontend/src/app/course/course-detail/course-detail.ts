import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Course } from '../course';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-detail.html',
  styleUrl: './course-detail.css'
})
export class CourseDetail implements OnInit {
  course: any;

  constructor(
    private route: ActivatedRoute,
    private courseService: Course
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.courseService.getCourse(id!).subscribe({
      next: (res) => {
        this.course = res.course;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
