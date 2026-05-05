import { Component, Injector, runInInjectionContext } from '@angular/core';
import { LanguagesService } from '../services/languages-service/languages';
import { Languages } from '../models/languages/languages.model';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-admin-languages',
  standalone: false,
  templateUrl: './admin-languages.html',
  styleUrl: './admin-languages.css',
})
export class AdminLanguages {
  languagesList: Languages[] = [];
  myLanguage: Languages = new Languages();
  btntxt: string = "Agregar Idioma";

  constructor(
    public languagesService: LanguagesService, 
    private injector: Injector
  ) {
    this.languagesService.getLanguages().snapshotChanges().pipe(
      map(changes =>
        changes.map(c => ({ id: c.payload.doc.id, ...c.payload.doc.data() }))
      )
    ).subscribe(data => {
      this.languagesList = data;
    });
  }

  agregarLanguage() {
    this.languagesService.createLanguage(this.myLanguage).then(() => {
      console.log('Idioma agregado correctamente');
      this.myLanguage = new Languages(); // Limpiar formulario
    });
  }

  deleteLanguage(id?: string) {
    if (id) {
      runInInjectionContext(this.injector, () => {
        this.languagesService.deleteLanguage(id).then(() => {
          console.log('Idioma eliminado');
        }).catch(err => console.error('Error al eliminar:', err));
      });
    }
  }
}