import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Actor } from '../entities/actor.entity';

@Injectable()
export class ActorsService {
  constructor(@InjectRepository(Actor) private repo: Repository<Actor>) {}

  findAll() {
    return this.repo.find();
  }

  create(body: any) {
    const actor = this.repo.create(body);
    return this.repo.save(actor);
  }
}
