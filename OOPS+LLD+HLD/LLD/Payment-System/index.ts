import { PaymentFactory }
from "./factory/PaymentFactory.js";

import { PaymentService }
from "./services/PaymentService.js";

const paymentStrategy =
  PaymentFactory.createPayment(
    "card",
    {
      cardNumber: "1234456789072345"
    }
  );

const paymentService =
  new PaymentService(paymentStrategy);

paymentService.processPayment(500);