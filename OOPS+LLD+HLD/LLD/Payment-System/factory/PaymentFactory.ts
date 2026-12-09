import type {PaymentStrategy}
from "../interfaces/PaymentStrategy.js";

import {UPIPayment}
from "../strategies/UPIPayment.js";

import {CardPayment}
from "../strategies/CardPayment.js";

import {WalletPayment}
from "../strategies/WalletPayment.js";

export class PaymentFactory {

  static createPayment(
    type: string,
    details: any
  ): PaymentStrategy {

    switch(type) {

      case "upi":
        return new UPIPayment(details.upiId);

      case "card":
        return new CardPayment(
          details.cardNumber
        );

      case "wallet":
        return new WalletPayment(
          details.balance
        );

      default:
        throw new Error(
          "Invalid payment type"
        );
    }
  }
}

