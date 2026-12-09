// class User {

//   constructor(
//     public name: string
//   ) {}

//   greet(): void {
//     console.log(
//       `Hello ${this.name}`
//     );
//   }
// }

// const user = new User("Mandira");

// user.greet();

// import type { PaymentMethod } from "./PaymentMethod.js";
// import UPIPayment from "./UPIPayment.js";
// import CardPayment from "./CardPayment.js";


// // POLYMORPHISM
// const payment: PaymentMethod =
//   new UPIPayment();

// payment.pay(500);


// // Change behavior dynamically
// const cardPayment: PaymentMethod =
//   new CardPayment();

// cardPayment.pay(1000);

// import Order from "./Order.js";
// import { OrderStatus } from "./OrderStatus.js";

// const order = new Order();

// console.log(
//   order.getStatus()
// );

// order.updateStatus(
//   OrderStatus.COMPLETED
// );

// console.log(
//   order.getStatus()
// );

// import { Repository }
// from "./Repository.js";

// import { User }
// from "./User.js";

// import { Product }
// from "./Product.js";


// // User Repository
// const userRepo =
//   new Repository<User>();

// userRepo.add(
//   new User(1, "Mandira")
// );

// console.log(
//   userRepo.getAll()
// );


// // Product Repository
// const productRepo =
//   new Repository<Product>();

// productRepo.add(
//   new Product(101, "Laptop")
// );

// console.log(
//   productRepo.getAll()
// );


import  { Engine }
from "./Engine.js";

import  { Car }
from "./Car.js";

const engine = new Engine();

const car = new Car(engine);

car.startCar();