import { ParkingFloor } from "./ParkingFloor.js";
import { Vehicle } from "./Vehicle.js";
import { Ticket } from "./Ticket.js";

export class ParkingLot {
  private static instance: ParkingLot;
  private floors: ParkingFloor[] = [];
  private ticketCounter = 1;

  // Private constructor for Singleton pattern
  private constructor() {}

  // Singleton getInstance method
  static getInstance(): ParkingLot {
    if (!ParkingLot.instance) {
      ParkingLot.instance = new ParkingLot();
    }
    return ParkingLot.instance;
  }

  addFloor(floor: ParkingFloor): void {
    this.floors.push(floor);
  }

  parkVehicle(vehicle: Vehicle): Ticket {
    for (const floor of this.floors) {
      const slot = floor.getAvailableSlot(vehicle.vehicleType);

      if (slot) {
        slot.parkVehicle(vehicle);
        return new Ticket(this.ticketCounter++, vehicle, slot);
      }
    }

    throw new Error("No available slot");
  }

  removeVehicle(ticket: Ticket): void {
    ticket.slot.removeVehicle();
    console.log(`Vehicle removed from slot ${ticket.slot.slotNumber}`);
  }
}


