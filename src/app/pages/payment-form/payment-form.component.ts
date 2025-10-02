// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-payment-form',
//   templateUrl: './payment-form.component.html',
//   styleUrls: ['./payment-form.component.css']
// })
// export class PaymentFormComponent implements OnInit {

//   constructor() { }

//   ngOnInit(): void {
//   }

// }
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, Validators } from '@angular/forms';
import { TransactionService } from '../../services/transaction.service';
import { PaymentTransaction } from '../../models/payment-transaction';

@Component({
  selector: 'app-payment-form',
  templateUrl: './payment-form.component.html',
  styleUrls: ['./payment-form.component.css']
})


export class PaymentFormComponent {
  paymentForm;
  loading = false;

  constructor(private fb: FormBuilder, private txService: TransactionService) {
    this.paymentForm = this.fb.group({
    currency: ['COP', Validators.required],
    amount: [null, [Validators.required, Validators.min(0.01)]],
    description: ['', Validators.required],
    name: ['', Validators.required],
    documentType: ['Cédula', Validators.required],
    cardNumber: ['', [Validators.required, Validators.pattern(/^\d{13,19}$/)]],
    expiryDate: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]],
    cvv: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]]
  });
  }

  onSubmit() {
    if (this.paymentForm.invalid) {
      this.paymentForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    const payload: PaymentTransaction = this.paymentForm.value as PaymentTransaction;

    this.txService.postPayment(payload).subscribe({
      next: (res) => {
        this.loading = false;
        alert('Pago registrado correctamente (simulado). ID: ' + res.id);
        this.paymentForm.reset({ currency: 'COP', documentType: 'Cédula' });
      },
      error: (err) => {
        this.loading = false;
        console.error(err);
        alert('Error registrando el pago');
      }
    });
  }
}
