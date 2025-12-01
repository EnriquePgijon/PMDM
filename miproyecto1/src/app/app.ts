import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Alumno } from '../nuevo/alumno/alumno';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Alumno],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('miproyecto1');
}
