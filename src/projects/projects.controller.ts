import { Controller, Get } from "@nestjs/common";
import { Project, ProjectsService } from "./projects.service.js";

@Controller("projects")
export class ProjectsController {
  constructor (private readonly ProjectsService: ProjectsService) {}

  @Get()
  getProjects(): Project[] {
    return this.ProjectsService.getProjects()
  }
}