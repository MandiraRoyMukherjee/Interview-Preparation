const NotificationFactory = require("./factory/NotificationFactory");
const NotificationService = require("./services/NotificationService");
// Create notification strategy
const smsNotification =
  NotificationFactory.createNotification("sms");

// Inject dependency
const notificationService =
  new NotificationService(smsNotification);

// Send notification
notificationService.send("Welcome Mandira!");