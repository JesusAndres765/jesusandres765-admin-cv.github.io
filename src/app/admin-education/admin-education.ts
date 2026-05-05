import { Component, Injector, runInInjectionContext } from '@angular/core';
import { EducationService } from '../services/education-service/education';
import { Education } from '../models/education/education.model';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-admin-education',
  standalone: false,
  templateUrl: './admin-education.html',
  styleUrl: './admin-education.css',
})
export class AdminEducation {
  educationList: Education[] = [];
  myEducation: Education = new Education();
  btntxt: string = "Agregar Educación";

  constructor(
    public educationService: EducationService, 
    private injector: Injector
  ) {
    this.educationService.getEducation().snapshotChanges().pipe(
      map(changes =>
        changes.map(c => ({ id: c.payload.doc.id, ...c.payload.doc.data() }))
      )
    ).subscribe(data => {
      this.educationList = data;
    });
  }

  agregarEducation() {
    this.educationService.createEducation(this.myEducation).then(() => {
      console.log('Educación agregada!');
      this.myEducation = new Education(); // Limpiamos el formulario
    });
  }

  deleteEducation(id?: string) {
    if (id) {
      runInInjectionContext(this.injector, () => {
        this.educationService.deleteEducation(id).then(() => {
          console.log('Registro eliminado exitosamente');
        }).catch(err => console.error('Error al eliminar:', err));
      });
    }
  }
}