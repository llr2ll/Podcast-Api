import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { EpisodesModule } from './episodes/episodes.module.js';
import { ConfigModule } from './config/config.module.js';
import { TopicsModule } from './topics/topics.module.js';

@Module({
  imports: [EpisodesModule, ConfigModule, TopicsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
