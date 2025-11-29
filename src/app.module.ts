import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MoviesModule } from './movies/movies.module';
import { DirectorsModule } from './directors/directors.module';
import { ActorsModule } from './actors/actors.module';
import { GenresModule } from './genres/genres.module';

import { Movie } from './entities/movie.entity';
import { Director } from './entities/director.entity';
import { Actor } from './entities/actor.entity';
import { Genre } from './entities/genre.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      synchronize: true,
      entities: [Movie, Director, Actor, Genre],
    }),
    MoviesModule,
    DirectorsModule,
    ActorsModule,
    GenresModule,
  ],
})
export class AppModule {}
