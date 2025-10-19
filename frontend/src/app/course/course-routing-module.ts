import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CourseList } from './course-list/course-list';
import { CourseDetail } from './course-detail/course-detail';

const routes: Routes = [
  { path: 'courses', component: CourseList },
  { path: 'course/:id', component: CourseDetail }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CourseRoutingModule { }
