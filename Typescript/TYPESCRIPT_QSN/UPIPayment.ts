import type { PaymentMethod } from "./PaymentMethod.js";

class UPIPayment implements PaymentMethod {

validate(): boolean {
     console.log(
      "Validating UPI..."
    );

    return true;
}

  pay(amount: number): void {

    if (this.validate()) {

      console.log(
        `UPI Payment of ${amount} successful`
      );
    }
  }

    

}
export default UPIPayment;