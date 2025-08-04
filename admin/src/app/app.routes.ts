
import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard';
import { ProductsComponent } from './products/products';
import { Users } from './users/users';
import { Orders } from './orders/orders';
import { Clips } from './clips/clips';
import { Linkable } from './linkable/linkable';
import { Transfers } from './transfers/transfers';
import {CashoutComponent} from './cashout/cashout';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'users', component: Users },
  { path: 'orders', component: Orders },
  { path: 'cashout', component: CashoutComponent},
  { path: 'clips', component: Clips },
  { path: 'linkable', component: Linkable },
  { path: 'transfers', component: Transfers }
];
