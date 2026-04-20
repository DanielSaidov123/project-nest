import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';

interface CreateItemDto {
  name: string;
  description?: string;
  price: number;
}

interface UpdateItemDto {
  name?: string;
  description?: string;
  price?: number;
}

@Controller('api/items')
export class ItemsController {
  constructor(@Inject('ITEMS_SERVICE') private readonly client: ClientProxy) {}

  @Get()
  findAll() {
    return this.client.send({ cmd: 'findAll' }, {});
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.client.send({ cmd: 'findOne' }, Number(id));
  }

  @Post()
  create(@Body() body: CreateItemDto) {
    return this.client.send({ cmd: 'createItem' }, body);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: UpdateItemDto) {
    return this.client.send({ cmd: 'updateItem' }, { id: Number(id), update: body });
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.client.send({ cmd: 'removeItem' }, Number(id));
  }
}
