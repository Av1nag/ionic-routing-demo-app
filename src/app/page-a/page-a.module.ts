import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { PageAComponent } from './page-a.component';
import { PageARoutingModule } from './page-a-routing.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PageARoutingModule
  ],
  declarations: [PageAComponent]
})
export class PageAModule {}
