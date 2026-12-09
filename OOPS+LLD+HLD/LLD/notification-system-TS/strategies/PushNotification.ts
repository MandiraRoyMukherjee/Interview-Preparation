import type { NotificationStrategy } from "./NotificationStrategy.js";

export class PushNotification implements NotificationStrategy {
  send(message: string): void {
    console.log(`Push Notification Sent: ${message}`);
  }
}

// Made with Bob
