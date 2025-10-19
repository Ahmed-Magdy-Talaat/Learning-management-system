import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UploadCourse } from './upload-course/upload-course';
import { EditCourse } from './edit-course/edit-course';
import { InstructorDashboard } from './instructor-dashboard/instructor-dashboard';

const routes: Routes = [
  { path: 'upload-course', component: UploadCourse },
  { path: 'edit-course/:id', component: EditCourse },
  { path: 'dashboard', component: InstructorDashboard }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InstructorRoutingModule { }
