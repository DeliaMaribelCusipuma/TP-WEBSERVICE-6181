import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardMakerService } from '../../services/card-maker';

import * as bootstrap from 'bootstrap';

@Component({
  selector: 'app-card-maker',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-maker.html',
  styleUrl: './card-maker.css'
})

export class CardMakerComponent implements OnInit {

  marcas: any[] = [];
  modelos: any[] = [];

  marcaSeleccionada: string = '';

  constructor(private cardService: CardMakerService) { }

  ngOnInit(): void {
    this.obtenerMarcas();
  }

  obtenerMarcas() {

    this.cardService.getBrands().subscribe({
      next: (data) => {
        this.marcas = data;
      },

      error: (err) => {
        console.log(err);
      }
    });
  }

verModelos(id: number, nombre: string) {

  this.marcaSeleccionada = nombre;

  this.cardService.getModels(id).subscribe({

    next: (data) => {

      console.log(data);

this.modelos = data;

      const modalElement =
        document.getElementById('modelosModal');

      if (modalElement) {

        const modal =
          new bootstrap.Modal(modalElement);

        modal.show();
      }
    },

    error: (err) => {
      console.log(err);
    }

  });
}
}