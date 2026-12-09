export interface PaymentMethod {

  validate(): boolean;

  pay(amount: number): void;
}

