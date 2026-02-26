import { Component, Input, OnInit } from '@angular/core';
import { ipro } from 'src/app/model';

@Component({
  selector: 'app-productcard',
  templateUrl: './productcard.component.html',
  styleUrls: ['./productcard.component.scss']
})
export class ProductcardComponent implements OnInit {
@Input()productinfo!:Array<ipro>
  constructor() { }

  ngOnInit(): void {
  }

}
