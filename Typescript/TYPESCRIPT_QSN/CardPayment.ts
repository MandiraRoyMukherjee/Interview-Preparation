import  type { PaymentMethod }
from "./PaymentMethod.js";

class CardPayment
implements PaymentMethod {

  validate(): boolean {

    console.log(
      "Validating Card..."
    );

    return true;
  }

  pay(amount: number): void {

    if (this.validate()) {

      console.log(
        `Card Payment of ${amount} successful`
      );
    }
  }
}

export default CardPayment;