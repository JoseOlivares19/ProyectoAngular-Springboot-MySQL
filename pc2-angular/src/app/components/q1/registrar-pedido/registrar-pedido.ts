import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-registrar-pedido',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './registrar-pedido.html',
  styleUrl: './registrar-pedido.css'
})
export class RegistrarPedidoComponent implements OnInit {
  pedido = {
    nombreEstudiante: '',
    producto: '',
    cantidad: 1,
    observacion: ''
  };
  productos: any[] = [];
  mensajeExito = false;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getProductos().subscribe(data => {
      this.productos = data.filter((p: any) => p.stock > 0);
    });
  }

  registrar() {
    this.apiService.crearPedido(this.pedido).subscribe(res => {
      this.mensajeExito = true;
      this.pedido = { nombreEstudiante: '', producto: '', cantidad: 1, observacion: '' };
      setTimeout(() => this.mensajeExito = false, 3000);
    });
  }
}