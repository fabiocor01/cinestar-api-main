import { PartialType } from '@nestjs/mapped-types';
import { CreateMovieDto } from './create-movie.dto';

export class UpdateMovieDto extends PartialType(CreateMovieDto) {
  directorId?: string;
  actorsIds?: string[];
  genresIds?: number[];
}
