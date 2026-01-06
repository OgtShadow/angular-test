import { Routes } from '@angular/router';
import { ContentComponent } from './content/content.component';
import { AboutComponent } from './about/about.component';
import { MainPgComponent } from './main-pg/main-pg.component';

export const routes: Routes = [
  { path: '', component: MainPgComponent },
  { path: 'about', component: AboutComponent }
];
