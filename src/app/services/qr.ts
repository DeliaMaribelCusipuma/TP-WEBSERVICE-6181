import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class QrService {

  constructor(private http: HttpClient) {}

  generarQr(texto: string) {

    return this.http.get(
      `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${texto}`,
      { responseType: 'blob' }
    );
  }
}