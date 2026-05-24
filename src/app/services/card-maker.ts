import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CardMakerService {

  private apiUrl = 'https://car-specs.p.rapidapi.com/v2';

  constructor(private http: HttpClient) { }

  getBrands(): Observable<any> {

    const headers = new HttpHeaders({
      'X-RapidAPI-Key': '62338fa3eamshd0e501410fa69c9p1e1fc1jsn9f876d786e6d',
      'X-RapidAPI-Host': 'car-specs.p.rapidapi.com'
    });

    return this.http.get(
      `${this.apiUrl}/cars/makes`,
      { headers }
    );
  }

  getModels(brand: number): Observable<any> {

    const headers = new HttpHeaders({
      'X-RapidAPI-Key': '62338fa3eamshd0e501410fa69c9p1e1fc1jsn9f876d786e6d',
      'X-RapidAPI-Host': 'car-specs.p.rapidapi.com'
    });

    return this.http.get(
      `${this.apiUrl}/cars/makes/${brand}/models`,
      { headers }
    );
  }
}