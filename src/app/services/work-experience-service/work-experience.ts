import { Injectable } from '@angular/core';
import { AngularFirestore, AngularFirestoreCollection, AngularFirestoreCollectionGroup } from '@angular/fire/compat/firestore';
import { WorkExperience } from '../../models/work-experience/work-experience.model';

@Injectable({
  providedIn: 'root',
})

export class WorkExperienceService {

  private dbPath = '/work-experience';
  workExperienceRef: AngularFirestoreCollection<WorkExperience>;

  constructor(private db: AngularFirestore){
    this.workExperienceRef = db.collection(this.dbPath);
  }

  getWorkExperience(): AngularFirestoreCollection<WorkExperience>{
    return this.workExperienceRef;
  }

  createWorkExperience(myJob: WorkExperience): any {
  // 1. Creamos una copia para no afectar lo que el usuario ve en el formulario
  const jobData = { ...myJob }; 
  
  // 2. Eliminamos el campo 'id' de la copia. 
  // Al no enviarlo, Firebase entiende que debe generar uno aleatorio.
  delete jobData.id;            

  // 3. Enviamos los datos limpios
  return this.workExperienceRef.add(jobData);
}

deleteWorkExperience(id: string): Promise<void> {
  // Eliminamos la barra inicial si causa problemas y usamos la colección directamente
  return this.db.collection('work-experience').doc(id).delete();
}

}
