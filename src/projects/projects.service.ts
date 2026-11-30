import { Injectable } from '@nestjs/common';

export type Project = {
  id: number;
  name: string;
  description: string;
  status: 'available' | 'completed';
  createdAt: string;
};

@Injectable()
export class ProjectsService {
  private projects: Project[];

  constructor() {
    this.projects = [];
  }

  createProject(data: Pick<Project, 'name' | 'description'>) {
    const id =
      this.projects.length === 0
        ? 1
        : this.projects[this.projects.length - 1].id + 1;
    const date = Date.now().toString();

    const newProject: Project = {
      id: id,
      name: data.name,
      description: data.description,
      status: 'available',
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

    if (!index) {
      return null;
    }

    const deletableProject = this.projects[index];

    this.projects.splice(index, 1);

    return deletableProject;
  }

  patchProject(
    id: number,
    data: Partial<Pick<Project, 'name' | 'description'>>,
  ) {
    const projectIndex = this.projects.findIndex(
      (project) => project.id === id,
    );

    if (data.description)
      this.projects[projectIndex].description = data.description;
    if (data.name)
      this.projects[projectIndex].name = data.name;

    return this.projects[projectIndex]
  }
}
