import { Component, TemplateRef } from '@angular/core';
import { ProjectCardComponent } from "../project-card/project-card.component";
import { Project } from '../interfaces/project';
import { NgForOf } from "@angular/common";


@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ProjectCardComponent, NgForOf],
  providers: [],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {

projects:Project[]=[{
  id:0,
  name:"Recipes Website",
  summary:"An interactive project to showcase different tools and features of Bootstrap. It was the final project for the ITI's Bootstrap course",
  description:" ",
  projectLink:"https://github.com/Mennamr/recipesWebsite",
  tools:["HTML", "CSS", "JavaScript", "Bootstrap5"],
  pictures:["/assets/recettes.png "]
},
{
  id:1,
  name:"To-Do List",
  summary:"A simple To-do list website using HTML, CSS and JavaScript. CRUD operations are implemented with a simple and effective design. The website is responsive and utilizes session storage to keep the data and session history available.",
  description:" ",
  projectLink:"https://github.com/Mennamr/ToDoList",
  tools:["HTML", "CSS", "JavaScript"],
  pictures:["/assets/todo.png"]
},
{
  id:2,
  name:"Connect Four Game",
  summary:"A connect four game (also know as four in a row) using visual C# winforms.",
  description:" ",
  projectLink:"https://github.com/Mennamr/ConnectFour",
  tools:["C#" , "Windows Forms"],
  pictures:["/assets/connectFour.png"]
}

]


}
