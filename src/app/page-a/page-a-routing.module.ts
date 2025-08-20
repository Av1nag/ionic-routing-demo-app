import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AIComponent } from './a-i/a-i.component';
import { AIiComponent } from './a-ii/a-ii.component';
import { AIiiComponent } from './a-iii/a-iii.component';
import { PageAComponent } from './page-a.component';

const routes: Routes = [
  {
    path: '',
    component: PageAComponent,
    children: [
      {
        path: '',
        redirectTo: 'a-iii',
        pathMatch: 'full',
      },
      {
        path: 'a-i',
        component: AIComponent,
      },
      {
        path: 'a-ii',
        component: AIiComponent,
      },
      {
        path: 'a-iii',
        component: AIiiComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PageARoutingModule {}
