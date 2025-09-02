import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-home',
  imports: [ NgbModule,CommonModule,RouterModule,NgbCarouselModule ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  images = [
   'assets/images/hospital2.png',
    'assets/images/admin.jpg',
    'assets/images/cgmsc-logo.png'
  ];
  
  // images = [
  //   'assets/images/hospital2.png',
  //   'assets/images/admin.jpg',
  //   'assets/images/cgmsc-logo.png'
  // ];
  
}
