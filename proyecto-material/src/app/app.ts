import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nuevo } from '../componente/nuevo/nuevo';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Nuevo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proyecto-material');
}
