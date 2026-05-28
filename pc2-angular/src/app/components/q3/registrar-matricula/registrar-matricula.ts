import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-registrar-matricula',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './registrar-matricula.html',
  styleUrl: './registrar-matricula.css'
})
export class RegistrarMatriculaComponent implements OnInit {
  matricula = { nombre: '', codigoEstudiante: '', curso: '', turno: '' };
  cursos: any[] = [];
  resumenMatricula: any = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getCursos().subscribe(data => {
      this.cursos = data.filter((c: any) => c.vacantes > 0);
    });
  }

  enviarSolicitud() {
    this.apiService.crearMatricula(this.matricula).subscribe(res => {
      this.resumenMatricula = res;
      this.matricula = { nombre: '', codigoEstudiante: '', curso: '', turno: '' };
    });
  }
}