import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cursos-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cursos-list.html',
  styleUrl: './cursos-list.css'
})
export class CursosListComponent implements OnInit {
  cursos: any[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getCursos().subscribe(data => {
      this.cursos = data;
    });
  }
}