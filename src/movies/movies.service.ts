import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Movie } from '../entities/movie.entity';
import { Director } from '../entities/director.entity';
import { Actor } from '../entities/actor.entity';
import { Genre } from '../entities/genre.entity';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie) private readonly movieRepo: Repository<Movie>,
    @InjectRepository(Director) private readonly directorRepo: Repository<Director>,
    @InjectRepository(Actor) private readonly actorRepo: Repository<Actor>,
    @InjectRepository(Genre) private readonly genreRepo: Repository<Genre>,
  ) {}

  async findAll(query?: any) {
    return this.movieRepo.find();
  }

  async findOne(id: string) {
    const movie = await this.movieRepo.findOne({
      where: { id },
    });
    if (!movie) throw new NotFoundException('Movie not found');
    return movie;
  }

  async create(dto: CreateMovieDto) {
    const { directorId, actorsIds = [], genresIds = [], ...movieData } = dto;

    const movie = this.movieRepo.create(movieData);

    // Director
    if (directorId) {
      const director = await this.directorRepo.findOne({ where: { id: directorId } });
      if (!director) throw new NotFoundException(`Director ${directorId} not found`);
      movie.director = director as Director;
    }

    // Actors
    if (actorsIds.length > 0) {
      movie.actors = await this.actorRepo.findBy({
        id: In(actorsIds),
      });
    } else {
      movie.actors = [];
    }

    // Genres
    if (genresIds.length > 0) {
      movie.genres = await this.genreRepo.findBy({
        id: In(genresIds),
      });
    } else {
      movie.genres = [];
    }

    return this.movieRepo.save(movie);
  }

  async update(id: string, dto: UpdateMovieDto) {
    const movie = await this.movieRepo.findOne({ where: { id } });
    if (!movie) throw new NotFoundException('Movie not found');

    const { directorId, actorsIds = [], genresIds = [], ...movieData } = dto;

    Object.assign(movie, movieData);

    // Director
    if (directorId) {
      const director = await this.directorRepo.findOne({ where: { id: directorId } });
      if (!director) throw new NotFoundException(`Director ${directorId} not found`);
      movie.director = director as Director;
    }

    // Actors
    if (actorsIds.length > 0) {
      movie.actors = await this.actorRepo.findBy({
        id: In(actorsIds),
      });
    }

    // Genres
    if (genresIds.length > 0) {
      movie.genres = await this.genreRepo.findBy({
        id: In(genresIds),
      });
    }

    return this.movieRepo.save(movie);
  }

  async remove(id: string) {
    const movie = await this.movieRepo.findOne({ where: { id } });
    if (!movie) throw new NotFoundException('Movie not found');
    return this.movieRepo.remove(movie);
  }
}
