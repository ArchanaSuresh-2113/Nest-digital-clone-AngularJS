import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { Service } from './Pages/service/service';
import { Contact } from './Pages/contact/contact';
import { Industries } from './Pages/industries/industries';
import { About } from './Pages/about/about';

export const routes: Routes = [
  {path:'',redirectTo:'home',pathMatch:'full'},
  { path: 'home', component: Home },
  { path: 'service', component: Service },
  { path: 'contact', component: Contact },
  { path: 'industries', component: Industries },
  { path: 'about', component: About }
];
