import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductformComponent } from './productform/productform.component';
import { ProductcardComponent } from './productcard/productcard.component';
import {MatSnackBarModule} from '@angular/material/snack-bar';


@NgModule({
  declarations: [
    ProductformComponent,
    ProductcardComponent
  ],
  imports: [
    CommonModule,
    MatSnackBarModule
  ],
  exports:[ProductformComponent, ProductcardComponent]
})
export class InputModule { }
