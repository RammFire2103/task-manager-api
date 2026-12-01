import { Injectable, UnprocessableEntityException } from '@nestjs/common';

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

  createProject(data: Pick<Project, 'name' | 'description'>) {
    const date = Date.now();

    const newProject: Project = {
      id: this.nextid++,
      name: data.name,
      description: data.description,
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

  patchProject(
    id: number,
    data: Partial<Pick<Project, 'name' | 'description' | "status">>,
  ) {
    const projectIndex = this.projects.findIndex(
      (project) => project.id === id,
    );

    if (projectIndex === -1) {
      return null;
    }

    if (data.description !== undefined)
      this.projects[projectIndex].description = data.description;
    if (data.name !== undefined) {
      if (data.name.trim() === '') {
        throw new UnprocessableEntityException('Project name cannot be empty');
      }
      this.projects[projectIndex].name = data.name;
    }
    if (data.status !== undefined) {
      if (data.status !== 'active' && data.status !== 'completed') {
        throw new UnprocessableEntityException(
          'Project status must be either "active" or "completed"',
        );
      }
      this.projects[projectIndex].status = data.status;
    }

    return this.projects[projectIndex];
  }
}
