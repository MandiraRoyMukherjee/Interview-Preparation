import { Vehicle }
from "./Vehicle.js";

import { ParkingSlot }
from "./ParkingSlot.js";

export class Ticket {

  constructor(
    public ticketId: number,
    public vehicle: Vehicle,
    public slot: ParkingSlot
  ) {}
}

