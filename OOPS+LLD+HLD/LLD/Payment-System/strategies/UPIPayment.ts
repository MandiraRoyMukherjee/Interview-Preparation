import type { PaymentStrategy } from "../interfaces/PaymentStrategy.js";

export class UPIPayment implements PaymentStrategy{
      constructor(
    private upiId: string
  ) {}

    validate(): boolean {
    return this.upiId.includes("@");
  }
    pay(amount: number): void {

    if (!this.validate()) {
      throw new Error("Invalid UPI ID");
    }

    console.log(
      `UPI Payment of ${amount} successful`
    );
  }
}
