import { IsString, IsNumber, IsOptional, IsArray } from 'class-validator';

export class CreateMovieDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber()
  year?: number;

  @IsOptional()
  @IsString()
  directorId?: string;

  @IsOptional()
  @IsArray()
  actorsIds?: string[];

  @IsOptional()
  @IsArray()
  genresIds?: number[];
}
