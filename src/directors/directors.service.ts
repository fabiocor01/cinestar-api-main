import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Director } from '../entities/director.entity';

@Injectable()
export class DirectorsService {
  constructor(
    @InjectRepository(Director) private repo: Repository<Director>,
  ) {}

  findAll() {
    return this.repo.find();
  }

  create(body: any) {
    const director = this.repo.create(body);
    return this.repo.save(director);
  }
}