import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ipro } from 'src/app/model';
import { SnackbarService } from 'src/app/snackbar.service';

@Component({
  selector: 'app-productform',
  templateUrl: './productform.component.html',
  styleUrls: ['./productform.component.scss']
})
export class ProductformComponent implements OnInit {
@Output()addcustomevent:EventEmitter<ipro>=new EventEmitter<ipro>()
  constructor(private _snackbarservice : SnackbarService) { }

  ngOnInit(): void {
  }
onsubmitbtn(pname:HTMLInputElement, lname:HTMLInputElement, email:HTMLInputElement, age:HTMLInputElement){
  let obj={
    pname:pname.value,
    lname:lname.value,
    email:email.value,
    age:+age.value
  }
  this.addcustomevent.emit(obj)
  this._snackbarservice.oensnackbar('product Added successfully', 'Closed')
  pname.value=''
  lname.value=''
  email.value=''
  age.value=''
}
}
