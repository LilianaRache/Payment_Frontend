import { Component, OnInit } from '@angular/core';
import { TransactionService } from '../../services/transaction.service';
import { PaymentTransaction } from '../../models/payment-transaction';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { DatePipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-list',
  templateUrl: './admin-list.component.html',
  styleUrls: ['./admin-list.component.css'],
  //imports: [ReactiveFormsModule, DatePipe, CommonModule]
})
export class AdminListComponent implements OnInit {
  transactions: PaymentTransaction[] = [];
  loading = false;
  error = '';

  constructor(private txService: TransactionService, private router: Router) {}

  ngOnInit() {
    const user = localStorage.getItem('adminUser');
    const pass = localStorage.getItem('adminPass');

    if (!user || !pass) {
      this.router.navigate(['/admin/login']);
      return;
    }

    this.loading = true;
    this.txService.getPaymentsBasicAuth(user, pass).subscribe({
      next: (res) => {
        this.transactions = res;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.error = 'Error obteniendo transacciones (ver consola).';
        this.loading = false;
      }
    });
  }

  logout() {
    localStorage.removeItem('adminUser');
    localStorage.removeItem('adminPass');
    this.router.navigate(['/admin/login']);
  }
}
