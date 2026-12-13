import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TripList } from './trip-list/trip-list';
import { TripEdit } from './trip-edit/trip-edit';

const routes: Routes = [
  {
    path: '',
    component: TripList
  },
  {
    path: 'add',
    component: TripEdit
  },
  {
    path: 'edit/:tripCode',
    component: TripEdit
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

