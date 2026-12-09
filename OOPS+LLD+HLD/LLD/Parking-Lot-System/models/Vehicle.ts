import  { VehicleType }
from "../enums/VehicleType.js";

export class Vehicle {

  constructor(
    public plateNumber: string,
    public vehicleType: VehicleType
  ) {}
}

