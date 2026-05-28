import { Component } from '@angular/core';
import { ApiService } from '../../../services/api';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nueva-incidencia',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './nueva-incidencia.html',
  styleUrl: './nueva-incidencia.css'
})
export class NuevaIncidenciaComponent {
  incidencia = { aula: '', equipo: '', tipo: '', descripcion: '' };
  mensajeExito = false;
  mensajeError = false;

  constructor(private apiService: ApiService) {}

  registrar() {
    this.apiService.crearIncidencia(this.incidencia).subscribe({
      next: () => {
        this.mensajeExito = true;
        this.incidencia = { aula: '', equipo: '', tipo: '', descripcion: '' };
        setTimeout(() => this.mensajeExito = false, 3000);
      },
      error: () => {
        this.mensajeError = true;
        setTimeout(() => this.mensajeError = false, 3000);
      }
    });
  }
}