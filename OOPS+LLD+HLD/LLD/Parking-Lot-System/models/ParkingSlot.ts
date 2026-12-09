import { VehicleType }
from "../enums/VehicleType.js";

import 
{ Vehicle }
from "./Vehicle.js";

export class ParkingSlot {

  private parkedVehicle: Vehicle | null = null;

  constructor(
    public slotNumber: number,
    public vehicleType: VehicleType
  ) {}

  isAvailable(): boolean {
    return this.parkedVehicle === null;
  }

  parkVehicle(vehicle: Vehicle): void {

    if (!this.isAvailable()) {
      throw new Error("Slot occupied");
    }

    this.parkedVehicle = vehicle;
  }

  removeVehicle(): void {
    this.parkedVehicle = null;
  }

  getVehicle(): Vehicle | null {
    return this.parkedVehicle;
  }
}
