import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { EpisodesModule } from './episodes/episodes.module.js';

@Module({
  imports: [EpisodesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
