import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TripList } from './trip-list/trip-list';
import { TripEdit } from './trip-edit/trip-edit';
import { Login } from './login/login';
import { authGuard } from './services/auth.guard';

const routes: Routes = [
  {
    path: 'login',
    component: Login
  },
  {
    path: '',
    component: TripList,
    canActivate: [authGuard]
  },
  {
    path: 'add',
    component: TripEdit,
    canActivate: [authGuard]
  },
  {
    path: 'edit/:tripCode',
    component: TripEdit,
    canActivate: [authGuard]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }


