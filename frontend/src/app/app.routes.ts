import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'auth', loadChildren: () => import('./auth/auth-module').then(m => m.AuthModule) },
  { path: 'course', loadChildren: () => import('./course/course-module').then(m => m.CourseModule) },
  { path: 'order', loadChildren: () => import('./order/order-module').then(m => m.OrderModule) },
  { path: 'instructor', loadChildren: () => import('./instructor/instructor-module').then(m => m.InstructorModule) },
  { path: 'admin', loadChildren: () => import('./admin/admin-module').then(m => m.AdminModule) }
];
