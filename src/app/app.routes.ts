import { Routes } from '@angular/router';

import { PeliculasComponent } from './components/peliculas/peliculas';
import { CardMakerComponent } from './components/card-maker/card-maker';
import { ConversorComponent } from './components/conversor/conversor';
import { TextToSpeechComponent } from './components/text-to-speech/text-to-speech';
import { QrGeneratorComponent } from './components/qr-generator/qr-generator';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'peliculas',
    pathMatch: 'full'
  },

  {
    path: 'peliculas',
    component: PeliculasComponent
  },

  {
    path: 'card-maker',
    component: CardMakerComponent
  },
  {
  path: 'conversor',
  component: ConversorComponent
},
{
  path: 'text-to-speech',
  component: TextToSpeechComponent
},
{
  path: 'qr',
  component: QrGeneratorComponent
}

];