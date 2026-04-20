import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItemsModule } from './items/items.module';
import { Item } from './items/item.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.TYPEORM_HOST || 'localhost',
      port: Number(process.env.TYPEORM_PORT || 5432),
      username: process.env.TYPEORM_USERNAME || 'ffuser',
      password: process.env.TYPEORM_PASSWORD || 'ffpass',
      database: process.env.TYPEORM_DATABASE || 'ffapp',
      entities: [Item],
      synchronize: true,
    }),
    ItemsModule,
  ],
})
export class AppModule {}
