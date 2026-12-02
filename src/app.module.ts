import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ProjectsModule } from './projects/projects.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [ProjectsModule, TypeOrmModule.forRoot({
    type: "postgres", //тип БД
    host: "localhost", // хост
    port: 5432, // порт
    username: "postgres", // имя пользователя БД
    password: "x2Q7uQ5gsJ", // пароль пользователя
    database: "task_manager", // имя базы данных
    autoLoadEntities: true, // автоматически подключает все entity
    synchronize: true, // авто-создание таблиц по entity 
  })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
