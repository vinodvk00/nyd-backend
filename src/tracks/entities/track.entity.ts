import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Project } from './project.entity';

@Entity('tracks')
export class Track {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  description: string;

  @Column({ type: 'timestamp' })
  start: Date;

  @Column({ type: 'int', nullable: true })
  duration: number; // in seconds

  @Column({nullable: true})
  projectName: string;

  @ManyToOne(() => Project, project => project.tracks)
  @JoinColumn({name: 'projectId'})
  project: Project;

  @Column({nullable: true})
  projectId: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
