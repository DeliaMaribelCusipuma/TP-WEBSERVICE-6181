import { Component } from '@angular/core';

import { CommonModule }
from '@angular/common';

import { FormsModule }
from '@angular/forms';

import { TextToSpeechService }
from '../../services/text-to-speech';

@Component({
  selector: 'app-text-to-speech',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './text-to-speech.html',
  styleUrl: './text-to-speech.css'
})

export class TextToSpeechComponent {

  texto: string = '';

  idioma: string = 'alloy';

  audioUrl: string = '';

  voces: string[] = [
    'alloy',
    'echo',
    'fable',
    'onyx',
    'nova',
    'shimmer'
  ];

  constructor(
    private ttsService:
      TextToSpeechService
  ) { }

  generarAudio() {

    this.ttsService.generarAudio(
      this.texto,
      this.idioma
    ).subscribe({

      next: (audioBlob) => {

        const audio =
          new Blob([audioBlob], {
            type: 'audio/mp3'
          });

        this.audioUrl =
          URL.createObjectURL(audio);
      },

      error: (err) => {
        console.log(err);
      }

    });
  }
}