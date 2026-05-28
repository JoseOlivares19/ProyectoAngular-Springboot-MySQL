import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-incidencias-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './incidencias-list.html',
  styleUrl: './incidencias-list.css'
})
export class IncidenciasListComponent implements OnInit {
  incidencias: any[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.cargarIncidencias();
  }

  cargarIncidencias() {
    this.apiService.getIncidencias().subscribe(data => {
      this.incidencias = data;
    });
  }

  cambiarEstado(id: number, nuevoEstado: string) {
    this.apiService.cambiarEstadoIncidencia(id, nuevoEstado).subscribe(() => {
      this.cargarIncidencias();
    });
  }
}