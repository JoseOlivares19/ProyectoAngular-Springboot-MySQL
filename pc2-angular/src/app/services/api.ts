import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = '/universidad/api';

  constructor(private http: HttpClient) { }

  getProductos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/productos`);
  }

  crearPedido(pedido: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/pedidos`, pedido);
  }

  getIncidencias(): Observable<any> {
    return this.http.get(`${this.apiUrl}/incidencias`);
  }

  crearIncidencia(incidencia: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/incidencias`, incidencia);
  }

  cambiarEstadoIncidencia(id: number, estado: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/incidencias/${id}/estado`, { estado });
  }

  getCursos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/cursos`);
  }

  crearMatricula(matricula: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/matriculas`, matricula);
  }

  getTareas(): Observable<any> {
    return this.http.get(`${this.apiUrl}/tareas`);
  }

  crearTarea(tarea: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/tareas`, tarea);
  }

  eliminarTarea(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/tareas/${id}`);
  }
}