import { Engine }
from "./Engine.js";

export class Car {

  // Car HAS-A Engine
  constructor(
    private engine: Engine
  ) {}

  startCar(): void {

    console.log(
      "Starting car..."
    );

    // object collaboration
    this.engine.startEngine();

    console.log(
      "Car started"
    );
  }
}

