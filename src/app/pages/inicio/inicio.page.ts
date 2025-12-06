import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { historiaclinica } from 'src/app/models/historia-clinica.model';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class InicioPage {
  paginaActiva = 'inicio';

  paciente: historiaclinica = {
    nombre: 'Meredith Ramirez Ortiz',
    edad: 25,
    tipoSangre: 'O+',
    foto: 'assets/icon/paciente.png'
  };

  resumen = [
    { titulo: 'Consultas', valor: 5 },
    { titulo: 'Diagnósticos', valor: 2 },
    { titulo: 'Recetas', valor: 4 },
    { titulo: 'Exámenes', valor: 3 },
  ];

  novedades = [
    { titulo: 'Nueva consulta registrada', descripcion: 'Dra. Gómez agregó una nueva consulta.', fecha: '28/10/2025' },
    { titulo: 'Resultados de exámenes', descripcion: 'Hemograma actualizado.', fecha: '27/10/2025' },
    { titulo: 'Receta emitida', descripcion: 'Paracetamol 500mg.', fecha: '26/10/2025' }
  ];

  setPaginaActiva(pagina: string) {
    this.paginaActiva = pagina;
  }
}
