import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ItemsController } from './items/items.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'ITEMS_SERVICE',
        transport: Transport.TCP,
        options: {
          host: process.env.ITEMS_SERVICE_HOST || '127.0.0.1',
          port: Number(process.env.ITEMS_SERVICE_PORT || '4001'),
        },
      },
    ]),
  ],
  controllers: [ItemsController],
})
export class AppModule {}
