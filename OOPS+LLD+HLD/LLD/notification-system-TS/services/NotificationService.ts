import type { NotificationStrategy } from "../strategies/NotificationStrategy.js";

export class NotificationService {
  constructor(private strategy: NotificationStrategy) {}

  send(message: string): void {
    this.strategy.send(message);
  }
}

