import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import { Header } from '../../models/header/header.model';

@Injectable({
  providedIn: 'root',
})
export class HeaderService {
  private dbPath = 'header';
  headerRef: AngularFirestoreCollection<Header>;

  constructor(private db: AngularFirestore) {
    this.headerRef = db.collection(this.dbPath);
  }

  getHeader(): AngularFirestoreCollection<Header> {
    return this.headerRef;
  }

  updateHeader(id: string, data: Header): Promise<void> {
  const item = { ...data };
  delete item.id; 
  // Acceso directo al documento para evitar problemas de referencia
  return this.db.doc(`header/${id}`).update(item);
}
}