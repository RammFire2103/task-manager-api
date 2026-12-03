import {
  IsEnum,
  IsString,
  Matches,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import { PartialType, PickType } from '@nestjs/mapped-types';
import { CreateProjectDto } from './create-project.dto.js';
import { ProjectStatus } from '../entities/project.entity.js';

export class PatchProjectDto extends PartialType(
  PickType(CreateProjectDto, ['description']),
) {
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @Matches(/\S/, { message: 'Name must not be empty' })
  @MaxLength(100)
  name?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(ProjectStatus, {
    message: 'Project status must be either "active" or "completed"',
  })
  status?: ProjectStatus;
}
