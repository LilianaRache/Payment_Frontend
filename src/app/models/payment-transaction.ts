export interface PaymentTransaction {
  id?: number;
  currency: 'COP' | 'USD';
  amount: number | null;
  description: string;
  name: string;
  documentType: 'Cédula' | 'Pasaporte';
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  createdAt?: string;
}
