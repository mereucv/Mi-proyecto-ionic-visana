import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import jsPDF from 'jspdf';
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
    { medicamento: 'Paracetamol', dosis: '500mg cada 8h', duracion: '5 días' },
  ];

  examenes = [
    { tipo: 'Hemograma', fecha: '10/10/2025', resultado: 'Normal' },
  ];

  constructor() {}

  agregarRegistro() { console.log('Nuevo registro'); }

  // Función para generar PDF dinámico
  private generarPDF(data: any, tipo: string) {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text(`Paciente: ${this.paciente.nombre}`, 10, 10);
    doc.text(`Tipo de Sangre: ${this.paciente.tipoSangre}`, 10, 20);
    doc.text(`--- ${tipo.toUpperCase()} ---`, 10, 30);

    let y = 40;
    for (const key in data) {
      if (data.hasOwnProperty(key)) {
        doc.text(`${key}: ${data[key]}`, 10, y);
        y += 10;
      }
    }

    doc.save(`${tipo}_${this.paciente.nombre}.pdf`);
  }

  verConsulta(c: any) { this.generarPDF(c, 'consulta'); }
  verDiagnostico(d: any) { this.generarPDF(d, 'diagnostico'); }
  verReceta(r: any) { this.generarPDF(r, 'receta'); }
  verExamen(e: any) { this.generarPDF(e, 'examen'); }

}
