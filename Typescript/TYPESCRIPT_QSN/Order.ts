import  { OrderStatus }
from   "./OrderStatus.js" 

class Order {

  // encapsulation
  private status: OrderStatus;

  constructor() {

    // default state
    this.status = OrderStatus.PENDING;
  }

  updateStatus(
    newStatus: OrderStatus
  ): void {

    this.status = newStatus;

    console.log(
      `Order updated to ${this.status}`
    );
  }

  getStatus(): OrderStatus {

    return this.status;
  }
}

export default Order;