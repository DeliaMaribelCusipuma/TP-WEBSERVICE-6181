import { Injectable } from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class ConversorService {

  constructor(private http: HttpClient) { }

  convertir(
    from: string,
    to: string,
    amount: number
  ) {

    return this.http.get<any>(
      `https://open.er-api.com/v6/latest/${from}`
    );
  }
}