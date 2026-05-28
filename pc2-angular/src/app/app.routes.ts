import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { ProductosListComponent } from './components/q1/productos-list/productos-list';
import { RegistrarPedidoComponent } from './components/q1/registrar-pedido/registrar-pedido';
import { IncidenciasDashboardComponent } from './components/q2/incidencias-dashboard/incidencias-dashboard';
import { IncidenciasListComponent } from './components/q2/incidencias-list/incidencias-list';
import { NuevaIncidenciaComponent } from './components/q2/nueva-incidencia/nueva-incidencia';
import { CursosListComponent } from './components/q3/cursos-list/cursos-list';
import { RegistrarMatriculaComponent } from './components/q3/registrar-matricula/registrar-matricula';
import { TareasListComponent } from './components/q4/tareas-list/tareas-list';
import { NuevaTareaComponent } from './components/q4/nueva-tarea/nueva-tarea';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'productos', component: ProductosListComponent },
  { path: 'registrar-pedido', component: RegistrarPedidoComponent },
  { path: 'dashboard-incidencias', component: IncidenciasDashboardComponent },
  { path: 'incidencias', component: IncidenciasListComponent },
  { path: 'nueva-incidencia', component: NuevaIncidenciaComponent },
  { path: 'cursos', component: CursosListComponent },
  { path: 'matricula', component: RegistrarMatriculaComponent },
  { path: 'tareas', component: TareasListComponent },
  { path: 'nueva-tarea', component: NuevaTareaComponent },
  { path: '**', redirectTo: '' }
];