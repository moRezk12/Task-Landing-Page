import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Ilibrary } from '../interface/libraries.interface';

@Injectable({
  providedIn: 'root'
})
export class LibrariesService {

  constructor(readonly http : HttpClient) { }

  private apiUrl = 'https://6804277679cb28fb3f5a7535.mockapi.io/api/order/Libraries';

  getLibraries(): Observable<Ilibrary[]> {
    return this.http.get<Ilibrary[]>(this.apiUrl);
  }
}
