import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection } from '@angular/fire/compat/firestore';
import { Education } from '../../models/education/education.model';

@Injectable({
  providedIn: 'root',
})
export class EducationService {
  private dbPath = 'education'; // Sin barra inicial para evitar errores de ruta
  educationRef: AngularFirestoreCollection<Education>;

  constructor(private db: AngularFirestore) {
    this.educationRef = db.collection(this.dbPath);
  }

  getEducation(): AngularFirestoreCollection<Education> {
    return this.educationRef;
  }

  createEducation(data: Education): any {
    const item = { ...data };
    delete item.id; // Eliminamos el id para que Firebase genere uno aleatorio
    return this.educationRef.add(item);
  }

  deleteEducation(id: string): Promise<void> {
    // Usamos la referencia directa para evitar errores de contexto de inyección
    return this.db.collection(this.dbPath).doc(id).delete();
  }
}