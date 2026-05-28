import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-tareas-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './tareas-list.html',
  styleUrl: './tareas-list.css'
})
export class TareasListComponent implements OnInit {
  tareas: any[] = [];
  mensajeExito = false;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.cargarTareas();
  }

  cargarTareas() {
    this.apiService.getTareas().subscribe(data => {
      this.tareas = data;
    });
  }

  eliminar(id: number) {
    if (confirm('¿Estás seguro de eliminar esta tarea?')) {
      this.apiService.eliminarTarea(id).subscribe(() => {
        this.mensajeExito = true;
        this.cargarTareas();
        setTimeout(() => this.mensajeExito = false, 3000);
      });
    }
  }
}