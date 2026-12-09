import { ParkingLot } from "./models/ParkingLot.js";
import { ParkingFloor } from "./models/ParkingFloor.js";
import { ParkingSlot } from "./models/ParkingSlot.js";
import { Vehicle } from "./models/Vehicle.js";
import { VehicleType } from "./enums/VehicleType.js";

// Get Singleton instance of Parking Lot
const parkingLot = ParkingLot.getInstance();

// Create Floor
const floor1 = new ParkingFloor(1);

// Add Slots
floor1.addSlot(new ParkingSlot(1, VehicleType.CAR));
floor1.addSlot(new ParkingSlot(2, VehicleType.BIKE));

// Add Floor to Parking Lot
parkingLot.addFloor(floor1);

// Create Vehicle
const car = new Vehicle("TN01AB1234", VehicleType.CAR);

// Park Vehicle with try-catch
try {
  const ticket = parkingLot.parkVehicle(car);
  console.log(`Vehicle parked. Ticket ID: ${ticket.ticketId}`);
} catch (error) {
  console.error(`Error: ${(error as Error).message}`);
}

// Try to park another car (should fail - no slots)
try {
  const car2 = new Vehicle("TN02XY5678", VehicleType.CAR);
  const ticket2 = parkingLot.parkVehicle(car2);
  console.log(`Vehicle parked. Ticket ID: ${ticket2.ticketId}`);
} catch (error) {
  console.error(`Error: ${(error as Error).message}`);
}

// Park a bike (should succeed)
try {
  const bike = new Vehicle("TN03AB9999", VehicleType.BIKE);
  const ticket3 = parkingLot.parkVehicle(bike);
  console.log(`Vehicle parked. Ticket ID: ${ticket3.ticketId}`);
} catch (error) {
  console.error(`Error: ${(error as Error).message}`);
}


