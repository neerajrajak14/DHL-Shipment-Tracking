import { Component } from '@angular/core';
import { ShipmentService } from 'src/app/core/services/shipment.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { Shipment } from 'src/app/shared/models/shipment';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
searchError: string = '';  

selectedShipment: any = null;
shipments: Shipment[] = [];  
  
constructor(private shipmentService: ShipmentService) {}
kpiCards: string[] = [];

onSearch(): void {
  if (this.trackingForm.valid) {
    
    const trackingNumber = this.trackingForm.value.trackingNumber;

    const shipment = this.shipments.find(
      s => s.trackingId === trackingNumber
    );

    if (shipment) {
    this.selectedShipment = shipment;
    } else {
    this.selectedShipment = null;
    this.searchError = 'Shipment Not Found';
    }

  } else {
    console.log('Tracking Number is required');
  }
}

ngOnInit() {
  this.kpiCards = this.shipmentService.getKpiCards();
  this.shipments = this.shipmentService.getShipments();
  console.log(this.shipments);
}

onCardClicked(cardName: string) {
  console.log(cardName + ' clicked');
}

trackingForm = new FormGroup({
  trackingNumber: new FormControl('', Validators.required)
});

}
