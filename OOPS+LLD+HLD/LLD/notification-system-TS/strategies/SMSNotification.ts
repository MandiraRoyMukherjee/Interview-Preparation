import type { NotificationStrategy } from "./NotificationStrategy.js";

export class SMSNotification implements NotificationStrategy {
  send(message: string): void {
    console.log(`SMS Sent: ${message}`);
  }
}


