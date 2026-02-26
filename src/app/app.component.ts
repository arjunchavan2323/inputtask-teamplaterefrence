import { Component } from '@angular/core';
import { ipro } from './model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'inputpractice1';



  productArray:Array<ipro>=[
    {
      pname:'jhon',
      lname:'doe',
      email:'jhon1234@gmail.com',
      age:23
    }
  ]


  onpushevent(e:ipro){
    this.productArray.push(e)
  }
}
