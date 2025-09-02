import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
// import { trigger, style, transition, animate } from '@angular/animations';
import { Router, RouterModule } from '@angular/router';
import { trigger, state, style, transition, animate } from '@angular/animations';
@Component({
  selector: 'app-navbar',
  imports: [CommonModule,RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
  animations: [
    trigger('submenuAnimation', [
      state('void', style({ height: '0', opacity: 0 })),
      state('*', style({ height: '*', opacity: 1 })),
      transition(':enter', [animate('200ms ease-out')]),
      transition(':leave', [animate('200ms ease-in')]),
    ])
  ]
})
export class NavbarComponent {
  isMenuOpen = false;
  isOpen = false;
aboutOpen = false;
companyOpen = false;
// isMenuOpen = false;
  constructor( private router: Router) {}
  // toggleMenu() {
  //   this.isMenuOpen = !this.isMenuOpen;
  // }

  logout() {
      localStorage.removeItem('auth');
      localStorage.removeItem('token');
      this.router.navigate(['/login']);
    }

    isServicesOpen = false;
isDesignOpen = false;

toggleMenu(menu: string) {
  if (menu === 'services') {
    this.isServicesOpen = !this.isServicesOpen;
  }
  if (menu === 'design') {
    this.isDesignOpen = !this.isDesignOpen;
  }
}




}
