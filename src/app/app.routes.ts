// import { Routes } from '@angular/router';
// import { HomeComponent } from './component/home/home.component';
// import { LoginComponent } from './authentication/login/login.component';
// import { authGuard } from './guards/auth.guard';


// export const routes: Routes = [
//     { path: '', component: HomeComponent, canActivate: [authGuard] },
//     { path: 'login', component: LoginComponent },
//     { path: 'Home', component: HomeComponent },
//     { path: '**', redirectTo: '' }
//   ];


  import { Routes } from '@angular/router';
import { HomeComponent } from './component/home/home.component';
import { LoginComponent } from './authentication/login/login.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' }, 
  { path: 'login', component: LoginComponent },
  { path: 'home', component: HomeComponent},
  // { path: 'home', component: HomeComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' }  
];
