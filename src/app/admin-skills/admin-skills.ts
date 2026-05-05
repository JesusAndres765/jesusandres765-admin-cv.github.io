import { Component, Injector, runInInjectionContext } from '@angular/core';
import { SkillsService } from '../services/skills-service/skills';
import { Skills } from '../models/skills/skills.model';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-admin-skills',
  standalone: false,
  templateUrl: './admin-skills.html',
  styleUrl: './admin-skills.css',
})
export class AdminSkills {
  skillsList: Skills[] = [];
  mySkill: Skills = new Skills();
  btntxt: string = "Agregar Habilidad";

  constructor(
    public skillsService: SkillsService, 
    private injector: Injector
  ) {
    this.skillsService.getSkills().snapshotChanges().pipe(
      map(changes =>
        changes.map(c => ({ id: c.payload.doc.id, ...c.payload.doc.data() }))
      )
    ).subscribe(data => {
      this.skillsList = data;
    });
  }

  agregarSkill() {
    this.skillsService.createSkill(this.mySkill).then(() => {
      console.log('Habilidad agregada!');
      this.mySkill = new Skills(); // Limpia campos
    });
  }

  deleteSkill(id?: string) {
    if (id) {
      runInInjectionContext(this.injector, () => {
        this.skillsService.deleteSkill(id).then(() => {
          console.log('Habilidad eliminada');
        });
      });
    }
  }
}