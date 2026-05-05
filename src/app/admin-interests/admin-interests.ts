import { Component, Injector, runInInjectionContext } from '@angular/core';
import { InterestsService } from '../services/interests-service/interests';
import { Interests } from '../models/interests/interests.model';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-admin-interests',
  standalone: false,
  templateUrl: './admin-interests.html',
  styleUrl: './admin-interests.css',
})
export class AdminInterests {
  interestsList: Interests[] = [];
  myInterest: Interests = new Interests();
  btntxt: string = "Agregar Interés";

  constructor(
    public interestsService: InterestsService, 
    private injector: Injector
  ) {
    this.interestsService.getInterests().snapshotChanges().pipe(
      map(changes =>
        changes.map(c => ({ id: c.payload.doc.id, ...c.payload.doc.data() }))
      )
    ).subscribe(data => {
      this.interestsList = data;
    });
  }

  agregarInterest() {
    this.interestsService.createInterest(this.myInterest).then(() => {
      console.log('Interés agregado');
      this.myInterest = new Interests();
    });
  }

  deleteInterest(id?: string) {
    if (id) {
      runInInjectionContext(this.injector, () => {
        this.interestsService.deleteInterest(id).then(() => {
          console.log('Interés eliminado');
        });
      });
    }
  }
}