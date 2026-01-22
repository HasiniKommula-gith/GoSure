import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Login } from './login/login';
import { NewLogin } from './new-login/new-login';

export const routes: Routes = [
  { path: 'dashboard', component: Dashboard },
  { path: '', component: NewLogin },
  {path:'Login',component:Login}

  
];
