import { IsEnum, IsOptional, IsString, Matches, MaxLength } from "class-validator"

enum ProjectStatus {
  ACTIVE = "active",
  COMPLETED = "completed"
}

export class PatchProjectDto {
  @IsString()
  @Matches(/\S/, {
    message: "Name must not be empty"
  })
  @MaxLength(100)
  @IsOptional()
  name: string;

  @IsString()
  @MaxLength(500)
  @IsOptional()
  description: string;

  @IsEnum(ProjectStatus, {
    message: 'Project status must be either "active" or "completed"',
  })
  @IsOptional()
  status: ProjectStatus;
} 