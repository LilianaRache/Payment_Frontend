import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { PaymentTransaction } from '../models/payment-transaction';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private baseUrl = '/api/payments';

  constructor(private http: HttpClient) {}

  postPayment(tx: PaymentTransaction): Observable<PaymentTransaction> {
    return this.http.post<PaymentTransaction>(this.baseUrl, tx);
  }

  getPaymentsBasicAuth(username: string, password: string): Observable<PaymentTransaction[]> {
    const token = btoa(`${username}:${password}`);
    const headers = new HttpHeaders({
      'Authorization': `Basic ${token}`
    });
    return this.http.get<PaymentTransaction[]>(this.baseUrl, { headers });
  }
}
