import type { PaymentStrategy}
from "../interfaces/PaymentStrategy.js";

import {Logger}
from "../logger/Logger.js";

export class PaymentService {
     private logger = Logger.getInstance();

    constructor(
        private strategy: PaymentStrategy,
    ) {}  
    
    
    processPayment(
        amount: number
    ): void {

        this.strategy.pay(amount);

        this.logger.log(
            `Payment of ${amount} processed`
        );
    }


}