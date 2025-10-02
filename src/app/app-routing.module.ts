import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PaymentFormComponent } from './pages/payment-form/payment-form.component';
import { AdminLoginComponent } from './pages/admin-login/admin-login.component';
import { AdminListComponent } from './pages/admin-list/admin-list.component';

const routes: Routes = [
  { path: '', component: PaymentFormComponent },
  { path: 'admin/login', component: AdminLoginComponent },
  { path: 'admin/list', component: AdminListComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
