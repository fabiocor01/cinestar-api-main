import { Injectable } from '@nestjs/common';

@Injectable()
export class GenresService {
  private genres = [
    { id: 1, name: 'Ciencia Ficción' },
    { id: 2, name: 'Acción' },
    { id: 3, name: 'Drama' },
  ];

  findAll() {
    return this.genres;
  }
}
