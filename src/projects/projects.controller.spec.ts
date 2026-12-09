import { NotFoundException, type INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { ProjectsController } from './projects.controller.js';
import { ProjectsService } from './projects.service.js';

describe('GET /projects/:id', () => {
  let app: INestApplication<App>;
  const getProjectById = vi.fn();

  beforeEach(async () => {
    getProjectById.mockReset();

    const module = await Test.createTestingModule({
      controllers: [ProjectsController],
      providers: [
        { provide: ProjectsService, useValue: { getProjectById } },
      ],
    }).compile();

    app = module.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('returns the project as JSON and passes a numeric ID to the service', async () => {
    const project = {
      id: 42,
      name: 'Release planning',
      description: null,
      status: 'active',
      createdAt: new Date('2026-01-01T10:00:00.000Z'),
    };
    getProjectById.mockResolvedValue(project);

    await request(app.getHttpServer())
      .get('/projects/42')
      .expect(200, { ...project, createdAt: project.createdAt.toISOString() });
    expect(getProjectById).toHaveBeenCalledWith(42);
  });

  it('returns 404 when the project does not exist', async () => {
    getProjectById.mockRejectedValue(new NotFoundException('Project not found'));

    await request(app.getHttpServer()).get('/projects/42').expect(404);
  });

  it('rejects a non-numeric ID before calling the service', async () => {
    await request(app.getHttpServer()).get('/projects/abc').expect(400);

    expect(getProjectById).not.toHaveBeenCalled();
  });
});
