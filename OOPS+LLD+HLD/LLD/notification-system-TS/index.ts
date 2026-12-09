import { NotificationFactory } from "./factory/NotificationFactory.js";
import { NotificationService } from "./services/NotificationService.js";

// Create notification strategy
const emailNotification = NotificationFactory.createNotification("email");

// Inject dependency
const notificationService = new NotificationService(emailNotification);

// Send notification
notificationService.send("Welcome Mandira!");


