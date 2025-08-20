import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-a-iii',
  templateUrl: './a-iii.component.html',
  styleUrls: ['./a-iii.component.scss'],
})
export class AIiiComponent implements OnInit {
  constructor(private router: Router) {}

  onClick() {
    this.router.navigate(['page-b']);
  }

  ngOnInit() {}

  ionViewWillEnter() {
    console.log('ionViewWillEnter in page-a-iii');
  }
}
