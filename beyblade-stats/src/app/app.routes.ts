import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { CombosComponent } from './features/combos/combos.component';
import { MatchesComponent } from './features/matches/matches.component';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'combos', component: CombosComponent },
  { path: 'matches', component: MatchesComponent },
];
