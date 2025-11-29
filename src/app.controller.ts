import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello(): any {
    return {
      mensaje: 'Bienvenido a la API CineStar',
      version: '1.0.0',
      autor: 'Fabio C.',
      endpoints: {
        peliculas: {
          'GET /movies': 'Listar películas',
          'POST /movies': 'Agregar película'
        },
        generos: {
          'GET /genres': 'Listar géneros disponibles'
        }
      }
    };
  }
}
