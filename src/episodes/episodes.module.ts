import { EpisodesController } from './episodes.controller.js';
import { Module } from '@nestjs/common';

@Module({
  controllers: [EpisodesController]
})
export class EpisodesModule {}
