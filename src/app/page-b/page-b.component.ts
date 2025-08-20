import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';

@Component({
  selector: 'app-page-b',
  templateUrl: './page-b.component.html',
  styleUrls: ['./page-b.component.scss'],
})
export class PageBComponent implements OnInit {
  constructor(private location: Location) {}

  ngOnInit() {}

  ionViewWillEnter() {
    console.log('ionViewWillEnter in page-b');
  }

  onClick() {
    this.location.back();
  }
}
