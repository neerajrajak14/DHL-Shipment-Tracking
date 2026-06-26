import { Injectable } from '@angular/core';
import { Shipment } from 'src/app/shared/models/shipment';

@Injectable({
  providedIn: 'root'
})
export class ShipmentService {

  constructor() { }

  getKpiCards() {
    return [
      'Total Shipments',
      'In Transit',
      'Delivered',
      'Delayed'
    ];
  }

  getShipments(): Shipment[] {
  return [
    {
      trackingId: 'TRK10001',
      status: 'In Transit',
      origin: 'Mumbai',
      destination: 'Berlin'
    },
    {
      trackingId: 'TRK10002',
      status: 'Delivered',
      origin: 'Delhi',
      destination: 'London'
    }
  ];
}

}