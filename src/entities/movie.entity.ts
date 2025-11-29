import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable } from 'typeorm';
import { Director } from './director.entity';
import { Actor } from './actor.entity';
import { Genre } from './genre.entity';

@Entity()
export class Movie {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  year: number;

  @ManyToOne(() => Director, (director) => director.movies, { eager: true, onDelete: 'SET NULL' })
  director: Director;

  @ManyToMany(() => Actor, { eager: true })
  @JoinTable()
  actors: Actor[];

  @ManyToMany(() => Genre, { eager: true })
  @JoinTable()
  genres: Genre[];
}
