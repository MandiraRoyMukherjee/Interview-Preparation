import { EmailNotification } from "../strategies/EmailNotification.js";
import { SMSNotification } from "../strategies/SMSNotification.js";
import { PushNotification } from "../strategies/PushNotification.js";
import type { NotificationStrategy } from "../strategies/NotificationStrategy.js";

export class NotificationFactory {
  static createNotification(type: string): NotificationStrategy {
    switch (type) {
      case "email":
        return new EmailNotification();

      case "sms":
        return new SMSNotification();

      case "push":
        return new PushNotification();

      default:
        throw new Error("Invalid notification type");
    }
  }
}


