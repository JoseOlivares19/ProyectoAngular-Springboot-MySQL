import { Component } from '@angular/core';
import { ApiService } from '../../../services/api';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-nueva-tarea',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './nueva-tarea.html',
  styleUrl: './nueva-tarea.css'
})
export class NuevaTareaComponent {
  tarea = { titulo: '', curso: '', fechaEntrega: '', estado: 'Pendiente', prioridad: 'Media' };
  mensajeExito = false;

  constructor(private apiService: ApiService) {}

  registrar() {
    this.apiService.crearTarea(this.tarea).subscribe(() => {
      this.mensajeExito = true;
      this.tarea = { titulo: '', curso: '', fechaEntrega: '', estado: 'Pendiente', prioridad: 'Media' };
      setTimeout(() => this.mensajeExito = false, 3000);
    });
  }
}