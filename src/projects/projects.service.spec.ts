import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service.js';
import { ProjectsService } from './projects.service.js';

describe('ProjectsService.getProjectById', () => {
  const project = {
    id: 42,
    name: 'Release planning',
    description: null,
    status: 'active',
    createdAt: new Date('2026-01-01T10:00:00.000Z'),
  };

  let service: ProjectsService;
  const first = vi.fn();
  const whereUnique = vi.fn();

  beforeEach(async () => {
    first.mockReset();
    whereUnique.mockReset().mockReturnValue({ first });

    const module = await Test.createTestingModule({
      providers: [
        ProjectsService,
        {
          provide: PrismaService,
          useValue: {
            db: { orm: { public: { Project: { whereUnique } } } },
          },
        },
      ],
    }).compile();

    service = module.get(ProjectsService);
  });

  it('returns the project matching the requested ID', async () => {
    first.mockResolvedValue(project);

    await expect(service.getProjectById(42)).resolves.toEqual(project);
    expect(whereUnique).toHaveBeenCalledWith({ id: 42 });
  });

  it('throws NotFoundException when the project does not exist', async () => {
    first.mockResolvedValue(null);

    await expect(service.getProjectById(42)).rejects.toThrow(NotFoundException);
  });
});
