import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TablaAlumnos } from './components/tabla-alumnos/tabla-alumnos';
import { TablaCursos } from './components/tabla-cursos/tabla-cursos';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [TablaAlumnos, TablaCursos, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true
})
export class App {

  cursos: boolean = true

  handleCambio() {
    this.cursos = !this.cursos
  }
}
