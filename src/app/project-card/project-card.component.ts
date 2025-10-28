import { Component, Input, TemplateRef } from '@angular/core';
import { Project } from '../interfaces/project';
import { NgForOf } from "@angular/common";
import { NgbModal, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';

import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [NgForOf,CommonModule, NgbModule],
  providers: [],
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.css'
})
export class ProjectCardComponent {
   /* modalRef?: BsModalRef;
  constructor(private modalService: BsModalService) {}
 
  openModal(){//template: TemplateRef<void>) {
    this.modalRef = this.modalService.show(' ');
  }*/
 constructor(private modalService: NgbModal) {}

  open(content: any) {
    this.modalService.open(content, { centered: true });
  }
  @Input() project={} as Project

}
