import { Component, Injector, runInInjectionContext } from '@angular/core';
import { WorkExperienceService } from '../services/work-experience-service/work-experience';
import { WorkExperience } from '../models/work-experience/work-experience.model';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-admin-workexperience',
  standalone: false,
  templateUrl: './admin-workexperience.html',
  styleUrl: './admin-workexperience.css',
})

export class AdminWorkexperience {
  itemCount: number = 0;
  btntxt: string = "Agregar";
  goalText: string = "";
  workExperience: WorkExperience[] = [];
  myWorkExperience: WorkExperience = new WorkExperience();

  accomplishmentsTxt: string = '';

  constructor(public workExperienceService: WorkExperienceService, private injector: Injector) {
    console.log(this.workExperienceService);
    this.workExperienceService.getWorkExperience().snapshotChanges().pipe(
      map(changes =>
        changes.map(c => 
        ({ id: c.payload.doc.id, ...c.payload.doc.data() })
        )
      )
    ).subscribe(data => {
      this.workExperience = data;
      console.log(this.workExperience);
    });
  }

  AgregarJob(){
    console.log(this.myWorkExperience);
    this.workExperienceService.createWorkExperience(this.myWorkExperience).then(() => {
      console.log('Created new item succesfully!');
      this.myWorkExperience = new WorkExperience();
    });
  }

  // En admin-workexperience.ts
deleteJob(id?: string) {
    if (id) {
      // Forzamos el contexto de inyección para evitar el error NG0203
      runInInjectionContext(this.injector, () => {
        this.workExperienceService.deleteWorkExperience(id).then(() => {
          console.log('Item deleted successfully!');
        }).catch(err => {
          console.error('Error deleting item:', err);
        });
      });
    }
  }

}
