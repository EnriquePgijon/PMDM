import { Component } from '@angular/core';
import { Contenido } from './contenido/contenido';
import { Side } from './side/side'; 
@Component({
  selector: 'app-container',
  imports: [Contenido,Side],
  templateUrl: './container.html',
  styleUrl: './container.css',
})
export class Container {

}
