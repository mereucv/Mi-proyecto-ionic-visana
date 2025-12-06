import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';

@Component({
  selector: 'app-pdf-viewer',
  templateUrl: './pdf-viewer.page.html',
  styleUrls: ['./pdf-viewer.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule, NgxExtendedPdfViewerModule]
})
export class PdfViewerPage {
  pdfSrc = '';

  constructor(private router: Router) {
    const nav = this.router.getCurrentNavigation();
    this.pdfSrc = nav?.extras?.state?.['pdfUrl'] || '';
  }
}
