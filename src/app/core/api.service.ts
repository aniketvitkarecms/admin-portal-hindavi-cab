import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, of, throwError } from 'rxjs';
export interface ApiBooking { id:string;employee:string;initials:string;route:string;driver:string;vehicle:string;time:string;status:'On Trip'|'Completed'|'Scheduled'|'Cancelled';fare:number; }
@Injectable({providedIn:'root'})
export class ApiService{
  readonly base='http://localhost:3000';
  constructor(private http:HttpClient){}
  getBookings():Observable<ApiBooking[]>{return this.http.get<ApiBooking[]>(`${this.base}/bookings`).pipe(catchError(()=>of([])))}
  addBooking(item:ApiBooking){return this.http.post<ApiBooking>(`${this.base}/bookings`,item)}
  updateBooking(item:ApiBooking){return this.http.put<ApiBooking>(`${this.base}/bookings/${encodeURIComponent(item.id)}`,item)}
  deleteBooking(id:string){return this.http.delete(`${this.base}/bookings/${encodeURIComponent(id)}`)}
}
