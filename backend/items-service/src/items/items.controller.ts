import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { ItemsService } from './items.service';

@Controller()
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @MessagePattern({ cmd: 'findAll' })
  findAll() {
    return this.itemsService.findAll();
  }

  @MessagePattern({ cmd: 'findOne' })
  findOne(id: number) {
    return this.itemsService.findOne(id);
  }

  @MessagePattern({ cmd: 'createItem' })
  createItem(data: { name: string; description?: string; price: number }) {
    return this.itemsService.create(data);
  }

  @MessagePattern({ cmd: 'updateItem' })
  updateItem(payload: { id: number; update: Partial<{ name: string; description?: string; price: number }> }) {
    return this.itemsService.update(payload.id, payload.update);
  }

  @MessagePattern({ cmd: 'removeItem' })
  removeItem(id: number) {
    return this.itemsService.remove(id);
  }
}
