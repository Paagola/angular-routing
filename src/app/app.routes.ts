import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { AulaComponent } from './pages/aula/aula.component';
import { MaterialesComponent } from './pages/aula/materiales/materiales.component';
import { DetalleMaterialComponent } from './pages/aula/detalle-material/detalle-material.component';
import { AvisosComponent } from './pages/aula/avisos/avisos.component';
import { NoEncontradoComponent } from './pages/no-encontrado/no-encontrado.component';

export const routes: Routes = [
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  { path: 'inicio', component: InicioComponent },
  {
    path: 'aula',
    component: AulaComponent,
    children: [
      { path: '', redirectTo: 'materiales', pathMatch: 'full' },
      { path: 'materiales', component: MaterialesComponent },
      { path: 'materiales/:id', component: DetalleMaterialComponent },
      { path: 'avisos', component: AvisosComponent },
    ],
  },
  {
    path: 'ayuda',
    loadComponent: () => import('./pages/ayuda/ayuda.component').then((m) => m.AyudaComponent),
  },

  // redirecciones, siempre antes del comodín
  { path: 'portal', redirectTo: '/aula', pathMatch: 'full' },
  { path: 'antiguo-material/:id', redirectTo: '/aula/materiales/:id', pathMatch: 'full' },

  { path: '**', component: NoEncontradoComponent },
];
