import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ShipmentService {
  private apiUrl = 'http://localhost:3000/shipments';

  constructor(private http: HttpClient) { }

  getShipments(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  addShipment(shipment: any): Observable<any> {
    return this.http.post(this.apiUrl, shipment);
  }
}
