import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-incidencias-dashboard',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './incidencias-dashboard.html',
  styleUrl: './incidencias-dashboard.css'
})
export class IncidenciasDashboardComponent implements OnInit {
  totalIncidencias = 0;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getIncidencias().subscribe(data => {
      this.totalIncidencias = data.length;
    });
  }
}