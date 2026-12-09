class NotificationService {
  constructor(notificationStrategy) {
    this.notificationStrategy = notificationStrategy;
  }

  send(message) {
    this.notificationStrategy.send(message);
  }
}

module.exports = NotificationService;