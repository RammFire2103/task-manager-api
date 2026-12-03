import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

export enum ProjectStatus {
  ACTIVE = "active",
  COMPLETED = "completed"
}

@Entity()
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: "text", "nullable": true })
  description: string | null;

  @Column({
    type: "enum",
    enum: ProjectStatus,
    default: ProjectStatus.ACTIVE
  })
  status?: ProjectStatus;

  @CreateDateColumn()
  createdAt: Date;
}