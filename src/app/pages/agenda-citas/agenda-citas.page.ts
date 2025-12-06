import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-agenda-citas',
  templateUrl: './agenda-citas.page.html',
  styleUrls: ['./agenda-citas.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule]
})
export class AgendaCitasPage {
  paciente = {
    nombre: 'Meredith Ramirez Ortiz',
    edad: 25,
    tipoSangre: 'O+'
  };

  citas = [
    { fecha: '30/10/2025', hora: '10:00', motivo: 'Consulta general', observaciones: 'Control rutinario' },
    { fecha: '31/10/2025', hora: '14:00', motivo: 'Control', observaciones: 'Seguimiento de tratamiento' }
  ];

  // Para mostrar/ocultar el formulario inline
  mostrarFormulario = false;
  nuevaCita: any = { motivo: '', observaciones: '' };

  generarPDF(cita: any) {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('Cita Médica', 105, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.text(`Paciente: ${this.paciente.nombre}`, 20, 40);
    doc.text(`Fecha: ${cita.fecha}`, 20, 50);
    doc.text(`Hora: ${cita.hora}`, 20, 60);
    doc.text(`Motivo: ${cita.motivo}`, 20, 70);
    doc.text(`Observaciones: ${cita.observaciones}`, 20, 80);
    doc.save(`Cita_${this.paciente.nombre}_${cita.fecha}.pdf`);
  }

  toggleFormulario() {
    this.mostrarFormulario = !this.mostrarFormulario;
    this.nuevaCita = { motivo: '', observaciones: '' };
  }

eliminarCita(cita: any) {
  const confirmacion = confirm(`¿Deseas eliminar la cita de "${cita.motivo}"?`);
  if (confirmacion) {
    this.citas = this.citas.filter(c => c !== cita);
  }
}

  guardarCita() {
    if (!this.nuevaCita.motivo) return alert('El motivo es obligatorio');
    const citaAGuardar = {
      fecha: new Date().toLocaleDateString(),
      hora: new Date().toLocaleTimeString(),
      ...this.nuevaCita
    };
    this.citas.push(citaAGuardar);
    this.toggleFormulario();
  }
}
