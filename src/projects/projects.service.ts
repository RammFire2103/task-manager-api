import { Injectable, NotFoundException, UnprocessableEntityException } from '@nestjs/common';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { PatchProjectDto } from './dto/patch-project.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Project } from './entities/project.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,
  ) {}

  async createProject(data: CreateProjectDto) {
    const project = this.projectRepository.create(data);
    await this.projectRepository.save(project)

    return project;
  }

  async getProjectById(id: number) {
    const project = await this.projectRepository.findOneBy({ id });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  async getProjects() {
    return await this.projectRepository.find();
  }

  async deleteProjectById(id: number) {
    const project = await this.projectRepository.findOneBy({ id });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return await this.projectRepository.remove(project);
  }

  async patchProject(id: number, data: PatchProjectDto) {
    const project = await this.projectRepository.findOneBy({ id });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    this.projectRepository.merge(project, data);

    return await this.projectRepository.save(project);
  }
}
