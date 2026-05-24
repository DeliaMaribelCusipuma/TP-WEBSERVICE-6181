import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QrService } from '../../services/qr';

@Component({
  selector: 'app-qr-generator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './qr-generator.html',
  styleUrl: './qr-generator.css'
})
export class QrGeneratorComponent {

  texto: string = '';
  qrUrl: any;

  constructor(private qrService: QrService) {}

  generar() {

    if (!this.texto) {
      return;
    }

    this.qrService.generarQr(this.texto)
      .subscribe((img: Blob) => {

        const reader = new FileReader();

        reader.onload = () => {
          this.qrUrl = reader.result;
        };

        reader.readAsDataURL(img);
      });
  }
}