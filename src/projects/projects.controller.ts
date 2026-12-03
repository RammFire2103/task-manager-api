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
import { ProjectsService } from './projects.service.js';
import { CreateProjectDto } from './dto/create-project.dto.js';
import { PatchProjectDto } from './dto/patch-project.dto.js';
import { Project } from './entities/project.entity.js';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  async getProjects(): Promise<Project[]> {
    return await this.projectsService.getProjects();
  }

  @Get(':id')
  async getProjectById(@Param('id', ParseIntPipe) id: number) {
    return await this.projectsService.getProjectById(id);
  }

  @Post()
  async createProject(@Body() data: CreateProjectDto) {
    return await this.projectsService.createProject(data);
  }

  @Patch(':id')
  async patchProject(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: PatchProjectDto,
  ) {
    return await this.projectsService.patchProject(id, data);
  }

  @Delete(':id')
   async deleteProjectById(@Param('id', ParseIntPipe) id: number) {
    return await this.projectsService.deleteProjectById(id);
  }
}
