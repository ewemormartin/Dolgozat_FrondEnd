import { Component, OnInit } from '@angular/core';
import { ShipmentService } from '../shipment-service.service';

@Component({
  selector: 'app-shipment',
  templateUrl: './shipment.component.html',
  styleUrls: ['./shipment.component.css']
})
export class ShipmentComponent implements OnInit {
  shipments: any[] = [];

  constructor(private shipmentService: ShipmentService) { }

  ngOnInit(): void {
    this.loadShipments();
  }

  loadShipments() {
    this.shipmentService.getShipments().subscribe(data => this.shipments = data);
  }
}
