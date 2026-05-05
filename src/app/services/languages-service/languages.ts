import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import { Languages } from '../../models/languages/languages.model';

@Injectable({
  providedIn: 'root',
})
export class LanguagesService {
  private dbPath = 'languages'; 
  languagesRef: AngularFirestoreCollection<Languages>;

  constructor(private db: AngularFirestore) {
    this.languagesRef = db.collection(this.dbPath);
  }

  getLanguages(): AngularFirestoreCollection<Languages> {
    return this.languagesRef;
  }

  createLanguage(lang: Languages): any {
    const item = { ...lang };
    delete item.id; // Evitamos enviar el ID undefined a Firebase
    return this.languagesRef.add(item);
  }

  deleteLanguage(id: string): Promise<void> {
    // Referencia directa para evitar errores de contexto de inyección (NG0203)
    return this.db.collection(this.dbPath).doc(id).delete();
  }
}