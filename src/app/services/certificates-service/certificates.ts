import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import { Certificates } from '../../models/certificates/certificates.model';

@Injectable({
  providedIn: 'root',
})
export class CertificatesService {
  private dbPath = 'certificates';
  certificatesRef: AngularFirestoreCollection<Certificates>;

  constructor(private db: AngularFirestore) {
    this.certificatesRef = db.collection(this.dbPath);
  }

  getCertificates(): AngularFirestoreCollection<Certificates> {
    return this.certificatesRef;
  }

  createCertificate(cert: Certificates): any {
    const item = { ...cert };
    delete item.id;
    return this.certificatesRef.add(item);
  }

  deleteCertificate(id: string): Promise<void> {
    return this.db.collection(this.dbPath).doc(id).delete();
  }
}