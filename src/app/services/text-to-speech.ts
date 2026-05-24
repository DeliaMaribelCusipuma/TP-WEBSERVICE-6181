import { Injectable } from '@angular/core';

import {
  HttpClient,
  HttpHeaders
} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class TextToSpeechService {

  private apiUrl =
    'https://open-ai-text-to-speech1.p.rapidapi.com/';

  constructor(private http: HttpClient) { }

  generarAudio(
    texto: string,
    idioma: string
  ) {

    const headers = new HttpHeaders({

      'x-rapidapi-key':
        '62338fa3eamshd0e501410fa69c9p1e1fc1jsn9f876d786e6d',

      'x-rapidapi-host':
        'open-ai-text-to-speech1.p.rapidapi.com',

      'Content-Type':
        'application/json'

    });

    const body = {

      model: 'tts-1',

      input: texto,

      voice: idioma

    };

    return this.http.post(
      this.apiUrl,
      body,
      {
        headers,
        responseType: 'blob'
      }
    );
  }
}