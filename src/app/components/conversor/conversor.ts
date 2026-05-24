import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ConversorService }
from '../../services/conversor';

@Component({
  selector: 'app-conversor',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './conversor.html',
  styleUrl: './conversor.css'
})

export class ConversorComponent {

  monto: number = 1;

  monedaOrigen: string = 'USD';
  monedaDestino: string = 'ARS';

  resultado: number = 0;

  monedas: string[] = [
    'USD',
    'EUR',
    'ARS',
    'BRL',
    'CLP',
    'UYU'
  ];

  constructor(
    private conversorService: ConversorService
  ) { }

  convertir() {

    this.conversorService.convertir(
      this.monedaOrigen,
      this.monedaDestino,
      this.monto
    ).subscribe({

     next: (data: any) => {

  const tasa =
    data.rates[this.monedaDestino];

  this.resultado =
    this.monto * tasa;
},

      error: (err) => {
        console.log(err);
      }

    });
  }
}