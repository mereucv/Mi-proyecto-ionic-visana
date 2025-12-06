import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { historiaclinica } from 'src/app/models/historia-clinica.model';

@Component({
  selector: 'app-historia-clinica',
  templateUrl: './historia-clinica.page.html',
  styleUrls: ['./historia-clinica.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class HistoriaClinicaPage {
  vistaActiva = 'consultas';

  paciente: historiaclinica = {
    nombre: 'Meredith Ramirez Ortiz',
    edad: 25,
    tipoSangre: 'O+',
    foto: 'assets/icon/paciente.png'
  };

  consultas = [
    { fecha: '12/10/2025', medico: 'Dra. Gómez', motivo: 'Dolor abdominal', observaciones: 'Tratamiento leve' },
    { fecha: '03/09/2025', medico: 'Dr. Castro', motivo: 'Chequeo anual', observaciones: 'Todo normal' },
  ];

  diagnosticos = [
    { enfermedad: 'Gastritis', tratamiento: 'Omeprazol 20mg diarios', detalles: 'Control mensual' },
  ];

  recetas = [
    { medicamento: 'Paracetamol', dosis: '500mg cada 8h', duracion: '5 días', archivo: 'assets/pdfs/paracetamol.pdf' },
  ];

  examenes = [
    { tipo: 'Hemograma', fecha: '10/10/2025', resultado: 'Normal', archivo: 'assets/pdfs/hemograma.pdf' },
  ];

  constructor(private router: Router) {}

  verPDF(archivo: string) {
    this.router.navigate(['/pdf-viewer'], { state: { pdf: archivo } });
  }

  agregarRegistro() { console.log('Nuevo registro'); }
}
