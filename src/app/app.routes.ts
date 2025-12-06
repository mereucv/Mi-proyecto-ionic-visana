import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full'
  },
  {
    path: 'inicio',
    loadComponent: () => import('./pages/inicio/inicio.page').then(m => m.InicioPage)
  },
  {
    path: 'historia-clinica',
    loadComponent: () => import('./pages/historia-clinica/historia-clinica.page')
      .then(m => m.HistoriaClinicaPage)
  },
  {
    path: 'agenda-citas',
    loadComponent: () => import('./pages/agenda-citas/agenda-citas.page')
      .then(m => m.AgendaCitasPage)
  },
  {
    path: 'pdf-viewer',
    loadComponent: () => import('./pages/pdf-viewer/pdf-viewer.page')
      .then(m => m.PdfViewerPage)
  }
];
