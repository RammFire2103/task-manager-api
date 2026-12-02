import { IsEnum, IsOptional } from "class-validator"
import { PartialType } from "@nestjs/mapped-types"
import { CreateProjectDto } from "./create-project.dto.js";

enum ProjectStatus {
  ACTIVE = "active",
  COMPLETED = "completed"
}

export class PatchProjectDto extends PartialType(CreateProjectDto) {
  @IsEnum(ProjectStatus, {
    message: 'Project status must be either "active" or "completed"',
  })
  @IsOptional()
  status: ProjectStatus;
} 