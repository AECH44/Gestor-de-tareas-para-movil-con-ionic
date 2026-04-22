import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: '',
        redirectTo: 'listTask',
        pathMatch: 'full'
      },
      {
        path: 'listTask',
        loadChildren: () =>
          import('../list-task/list-task.module').then(m => m.ListTaskPageModule)
      },
      {
        path: 'createTask',
        loadChildren: () =>
          import('../create-task/create-task.module').then(m => m.CreateTaskPageModule)
      },
      {
        path: 'completedTask',
        loadChildren: () =>
          import('../completed-task/completed-task.module').then(m => m.CompletedTaskPageModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TabsPageRoutingModule {}