import { ParkingSlot } from "./ParkingSlot.js";
import { VehicleType } from "../enums/VehicleType.js";

export class ParkingFloor {
  private slots: ParkingSlot[] = [];

  constructor(public floorNumber: number) {}

  addSlot(slot: ParkingSlot): void {
    this.slots.push(slot);
  }

  getAvailableSlot(vehicleType: VehicleType): ParkingSlot | null {
    for (const slot of this.slots) {
      if (slot.vehicleType === vehicleType && slot.isAvailable()) {
        return slot;
      }
    }
    return null;
  }
}

