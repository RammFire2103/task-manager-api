import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: "text", "nullable": true })
  description: string;

  @Column({
    type: "enum",
    enum: ["active", "completed"],
    default: "active"
  })
  status: 'active' | 'completed';

  @CreateDateColumn()
  createdAt: Date;
}