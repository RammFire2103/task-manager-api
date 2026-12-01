import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { PatchProjectDto } from './dto/patch-project.dto.js';

export type Project = {
  id: number;
  name: string;
  description: string;
  status: 'active' | 'completed';
  createdAt: number;
};

@Injectable()
export class ProjectsService {
  private projects: Project[];
  private nextid: number = 1;

  constructor() {
    this.projects = [];
  }

  createProject(data: CreateProjectDto) {
    const date = Date.now();

    const newProject: Project = {
      id: this.nextid++,
      name: data.name,
      description: data.description || '',
      status: 'active',
      createdAt: date,
    };

    this.projects.push(newProject);

    return newProject;
  }

  getProjectById(id: number) {
    return this.projects.find((project) => project.id === id);
  }

  getProjects() {
    return this.projects;
  }

  deleteProjectById(id: number) {
    const index = this.projects.findIndex((project) => project.id === id);

    if (index === -1) {
      return null;
    }

    const deletableProject = this.projects[index];

    this.projects.splice(index, 1);

    return deletableProject;
  }

  patchProject(id: number, data: PatchProjectDto) {
    const projectIndex = this.projects.findIndex(
      (project) => project.id === id,
    );

    if (projectIndex === -1) {
      return null;
    }

    if (data.description !== undefined)
      this.projects[projectIndex].description = data.description;
    if (data.name !== undefined) this.projects[projectIndex].name = data.name;
    if (data.status !== undefined)
      this.projects[projectIndex].status = data.status;

    return this.projects[projectIndex];
  }
}
