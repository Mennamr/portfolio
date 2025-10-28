import { Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { Component } from '@angular/core';
import { ContactComponent } from './contact/contact.component';
import { ProjectsComponent } from './projects/projects.component';
import { NotFoundComponent } from './not-found/not-found.component';

export const routes: Routes = [
    {path:"", redirectTo:"about", pathMatch:'full'},
    {path:'about', component:AboutComponent},
    {path:'contact', component:ContactComponent},
    {path:'projects', component:ProjectsComponent},
    


    {path:"**", component:NotFoundComponent}

];
