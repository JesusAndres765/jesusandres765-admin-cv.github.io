import { Component, Injector, runInInjectionContext } from '@angular/core';
import { HeaderService } from '../services/header-service/header';
import { Header } from '../models/header/header.model';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-admin-header',
  standalone: false,
  templateUrl: './admin-header.html',
  styleUrl: './admin-header.css',
})
export class AdminHeader {
  myHeader: Header = new Header();
  headerId: string = ''; // Guardamos el ID para poder actualizar

  constructor(public headerService: HeaderService, private injector : Injector) {
    this.headerService.getHeader().snapshotChanges().pipe(
      map(changes =>
        changes.map(c => ({ id: c.payload.doc.id, ...c.payload.doc.data() }))
      )
    ).subscribe(data => {
      if (data.length > 0) {
        this.myHeader = data[0]; // Tomamos el primer perfil encontrado
        this.headerId = data[0].id || '';
      }
    });
  }

  actualizarHeader() {
    if (this.headerId) {
      // Usamos el contexto de inyección para evitar el error NG0203
      runInInjectionContext(this.injector, () => {
        this.headerService.updateHeader(this.headerId, this.myHeader).then(() => {
          console.log('Perfil actualizado correctamente');
          alert('¡Datos actualizados!');
        }).catch(err => {
          console.error('Error al actualizar:', err);
        });
      });
    }
  }
}