import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { type Project, ProjectsService } from './projects.service.js';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { PatchProjectDto } from './dto/patch-project.dto.js';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  getProjects(): Project[] {
    return this.projectsService.getProjects();
  }

  @Get(':id')
  getProjectById(@Param('id', ParseIntPipe) id: number): Project | undefined {
    const project = this.projectsService.getProjectById(id);
    if (!project) {
      throw new NotFoundException(`Project with id ${id} not found`);
    }
    return project;
  }

  @Post()
  createProject(@Body() data: CreateProjectDto): Project {
    return this.projectsService.createProject(data);
  }

  @Patch(':id')
  patchProject(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: PatchProjectDto,
  ): Project | undefined {
    const project = this.projectsService.patchProject(id, data);
    if (!project) {
      throw new NotFoundException(`Project with id ${id} not found`);
    }
    return project;
  }

  @Delete(':id')
  deleteProjectById(@Param('id', ParseIntPipe) id: number): Project {
    const project = this.projectsService.deleteProjectById(id);
    if (!project) {
      throw new NotFoundException(`Project with id ${id} not found`);
    }
    return project;
  }
}
