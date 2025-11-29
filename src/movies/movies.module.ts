import { Module } from '@nestjs/common';
import { MoviesController } from './movies.controller';
import { MoviesService } from './movies.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Movie } from '../entities/movie.entity';
import { Director } from '../entities/director.entity';
import { Actor } from '../entities/actor.entity';
import { Genre } from '../entities/genre.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Movie, Director, Actor, Genre]),
  ],
  controllers: [MoviesController],
  providers: [MoviesService],
  exports: [MoviesService],
})
export class MoviesModule {}
