import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';


import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { AdminCertificates } from './admin-certificates/admin-certificates';
import { AdminEducation } from './admin-education/admin-education';
import { AdminHeader } from './admin-header/admin-header';
import { AdminInterests } from './admin-interests/admin-interests';
import { AdminLanguages } from './admin-languages/admin-languages';
import { AdminSkills } from './admin-skills/admin-skills';
import { AdminWorkexperience } from './admin-workexperience/admin-workexperience';

import { FormsModule } from '@angular/forms';
import { AngularFireModule } from '@angular/fire/compat';
import { environment } from '../environments/environment';

@NgModule({
  declarations: [
    App,
    AdminCertificates,
    AdminEducation,
    AdminHeader,
    AdminInterests,
    AdminLanguages,
    AdminSkills,
    AdminWorkexperience
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    AngularFireModule.initializeApp(environment.firebaseConfig),
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [App]
})
export class AppModule { }
