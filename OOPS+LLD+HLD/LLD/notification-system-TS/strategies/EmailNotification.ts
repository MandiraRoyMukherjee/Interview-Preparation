import type { NotificationStrategy } from "./NotificationStrategy.ts";

export class EmailNotification implements NotificationStrategy {
  send(message: string): void {
    console.log(`Email Sent: ${message}`);
  }
}

