import type { PaymentStrategy }
from "../interfaces/PaymentStrategy.js";

export class WalletPayment
implements PaymentStrategy {

  constructor(
    private balance: number
  ) {}

  validate(): boolean {
    return this.balance > 0;
  }

  pay(amount: number): void {

    if (!this.validate()) {
      throw new Error("Insufficient balance");
    }

    console.log(
      `Wallet Payment of ${amount} successful`
    );
  }
}

