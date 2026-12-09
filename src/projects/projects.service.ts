import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { PatchProjectDto } from './dto/patch-project.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ProjectsService {
  constructor(
    @Inject(PrismaService)
    private readonly prismaService: PrismaService,
  ) {}

  async createProject(data: CreateProjectDto) {
    const project = await this.prismaService.db.orm.public.Project.create(data);

    return project;
  }

  async getProjectById(id: number) {
    const project = await this.prismaService.db.orm.public.Project.whereUnique({ id }).first();

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  async getProjects() {
    return await this.prismaService.db.orm.public.Project.all();
  }

  async deleteProjectById(id: number) {
    const project = await this.prismaService.db.orm.public.Project.whereUnique({ id }).delete();

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }

  async patchProject(id: number, data: PatchProjectDto) {
    const project = await this.prismaService.db.orm.public.Project.whereUnique({ id }).update(
      data,
    );

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return project;
  }
}
