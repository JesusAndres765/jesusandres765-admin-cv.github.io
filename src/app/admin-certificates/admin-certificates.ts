import { Component, Injector, runInInjectionContext } from '@angular/core';
import { CertificatesService } from '../services/certificates-service/certificates';
import { Certificates } from '../models/certificates/certificates.model';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-admin-certificates',
  standalone: false,
  templateUrl: './admin-certificates.html',
  styleUrl: './admin-certificates.css',
})
export class AdminCertificates {
  certificatesList: Certificates[] = [];
  myCertificate: Certificates = new Certificates();
  btntxt: string = "Agregar Certificado";

  constructor(
    public certificatesService: CertificatesService, 
    private injector: Injector
  ) {
    this.certificatesService.getCertificates().snapshotChanges().pipe(
      map(changes =>
        changes.map(c => ({ id: c.payload.doc.id, ...c.payload.doc.data() }))
      )
    ).subscribe(data => {
      this.certificatesList = data;
    });
  }

  agregarCertificate() {
    this.certificatesService.createCertificate(this.myCertificate).then(() => {
      console.log('Certificado guardado con éxito');
      this.myCertificate = new Certificates();
    });
  }

  deleteCertificate(id?: string) {
    if (id) {
      runInInjectionContext(this.injector, () => {
        this.certificatesService.deleteCertificate(id).then(() => {
          console.log('Certificado eliminado');
        });
      });
    }
  }
}