import { Component, Output, EventEmitter } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agregar-cita-modal',
  template: ``,

  
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AgregarCitaModal {
  @Output() citaGuardada = new EventEmitter<any>();

  fecha = '';
  hora = '';
  motivo = '';
  observaciones = '';

  constructor(private modalCtrl: ModalController) {}

  guardarCita() {
    const nuevaCita = {
      fecha: this.fecha,
      hora: this.hora,
      motivo: this.motivo,
      observaciones: this.observaciones
    };
    this.citaGuardada.emit(nuevaCita);
    this.modalCtrl.dismiss();
  }

  cancelar() {
    this.modalCtrl.dismiss();
  }
}
