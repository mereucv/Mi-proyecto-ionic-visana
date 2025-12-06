import { Component } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agregar-cita-modal',
  template: `
  <ion-header>
    <ion-toolbar color="primary">
      <ion-title>Agregar Cita</ion-title>
      <ion-buttons slot="end">
        <ion-button (click)="cerrarModal()">Cerrar</ion-button>
      </ion-buttons>
    </ion-toolbar>
  </ion-header>

  <ion-content class="ion-padding">
    <ion-item>
      <ion-label position="stacked">Motivo</ion-label>
      <ion-input [(ngModel)]="motivo"></ion-input>
    </ion-item>

    <ion-item>
      <ion-label position="stacked">Observaciones</ion-label>
      <ion-textarea [(ngModel)]="observaciones"></ion-textarea>
    </ion-item>

    <ion-button expand="block" color="primary" class="ion-margin-top" (click)="guardar()">Guardar</ion-button>
  </ion-content>
  `,
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AgregarCitaModalComponent {
  motivo = '';
  observaciones = '';

  constructor(private modalCtrl: ModalController) {}

  cerrarModal() {
    this.modalCtrl.dismiss();
  }

  guardar() {
    if (!this.motivo) return alert('El motivo es obligatorio');
    this.modalCtrl.dismiss({ motivo: this.motivo, observaciones: this.observaciones });
  }
}
