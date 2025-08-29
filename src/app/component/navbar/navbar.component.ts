import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { trigger, style, transition, animate } from '@angular/animations';
import { Router } from '@angular/router';
@Component({
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
  animations: [
    trigger('dropdownAnimation', [
      transition(':enter', [
        style({ height: 0, opacity: 0 }),
        animate('200ms ease-out', style({ height: '*', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('200ms ease-in', style({ height: 0, opacity: 0 }))
      ])
    ])
  ]
})
export class NavbarComponent {
  isMenuOpen = false;
  isOpen = false;
aboutOpen = false;
companyOpen = false;
  constructor( private router: Router) {}
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logout() {
      localStorage.removeItem('auth');
      localStorage.removeItem('token');
      this.router.navigate(['/login']);
    }
}
