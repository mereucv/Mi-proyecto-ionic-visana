import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonApp, IonRouterOutlet, IonFab, IonFabButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { downloadOutline } from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [CommonModule, IonApp, IonRouterOutlet, IonFab, IonFabButton, IonIcon],
})
export class AppComponent {
  deferredPrompt: any = null;
  showInstallButton = false;

  constructor() {
    // Registrar ícono
    addIcons({ downloadOutline });

    // Capturar el evento antes de instalación
    window.addEventListener('beforeinstallprompt', (event: any) => {
      event.preventDefault();
      this.deferredPrompt = event;
      this.showInstallButton = true;
    });

    // Si la app ya está instalada, ocultar el botón
    window.addEventListener('appinstalled', () => {
      this.showInstallButton = false;
      this.deferredPrompt = null;
    });
  }

  async installPWA() {
    if (!this.deferredPrompt) return;

    this.deferredPrompt.prompt();
    const { outcome } = await this.deferredPrompt.userChoice;
    console.log(outcome === 'accepted' ? 'App instalada' : 'Instalación cancelada');

    this.deferredPrompt = null;
    this.showInstallButton = false;
  }
}
