import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PeliculasService {

  private apiUrl = 'https://imdb-top-100-movies.p.rapidapi.com/';

  constructor(private http: HttpClient) {}

  obtenerPeliculas(): Observable<any> {

    const headers = new HttpHeaders({
      'X-RapidAPI-Key': '62338fa3eamshd0e501410fa69c9p1e1fc1jsn9f876d786e6d',
      'X-RapidAPI-Host': 'imdb-top-100-movies.p.rapidapi.com'
    });

    return this.http.get(this.apiUrl, { headers });
  }
}