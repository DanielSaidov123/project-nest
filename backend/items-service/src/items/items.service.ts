import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Item } from './item.entity';

@Injectable()
export class ItemsService {
  constructor(@InjectRepository(Item) private itemsRepo: Repository<Item>) {}

  findAll() {
    return this.itemsRepo.find();
  }

  async findOne(id: number) {
    const item = await this.itemsRepo.findOneBy({ id });
    if (!item) {
      throw new NotFoundException('Item not found');
    }
    return item;
  }

  create(data: Partial<Item>) {
    const item = this.itemsRepo.create(data);
    return this.itemsRepo.save(item);
  }

  async update(id: number, update: Partial<Item>) {
    const item = await this.findOne(id);
    Object.assign(item, update, { updatedAt: new Date() });
    return this.itemsRepo.save(item);
  }

  async remove(id: number) {
    const item = await this.findOne(id);
    await this.itemsRepo.remove(item);
    return { deleted: true };
  }
}
