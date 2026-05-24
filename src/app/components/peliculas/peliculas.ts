import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PeliculasService } from '../../services/peliculas';

@Component({
  selector: 'app-peliculas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './peliculas.html',
  styleUrl: './peliculas.css'
})
export class PeliculasComponent {

  peliculas: any[] = [];

  constructor(private peliculasService: PeliculasService) {

    this.peliculasService.obtenerPeliculas().subscribe((data: any) => {
      console.log("DATA:", data);
      this.peliculas = data;
    });

  }

}