import type {PaymentStrategy} from "../interfaces/PaymentStrategy.js";

export class CardPayment
implements PaymentStrategy {

  constructor(
    private cardNumber: string
  ) {}

  validate(): boolean {
    return this.cardNumber.length === 16;
  }

  pay(amount: number): void {

    if (!this.validate()) {
      throw new Error("Invalid Card");
    }

    console.log(
      `Card Payment of ${amount} successful`
    );
  }
}

