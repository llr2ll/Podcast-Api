import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEpisodeDto } from './dto/create-episode.dto.js';
import { UpdateEpisodeDto } from './dto/update-episode.dto.js';
import { Episode } from './entities/episode.entity.js';

@Injectable()
export class EpisodesService {
  private episodes: Episode[] = [];
  private nextId = 1;

  create(dto: CreateEpisodeDto): Episode {
    const episode: Episode = { id: this.nextId++, ...dto };
    this.episodes.push(episode);
    return episode;
  }

  findAll(): Episode[] {
    return this.episodes;
  }

  findOne(id: number): Episode {
    const episode = this.episodes.find((e) => e.id === id);
    if (!episode) throw new NotFoundException(`Episode ${id} not found`);
    return episode;
  }

  update(id: number, dto: UpdateEpisodeDto): Episode {
    const episode = this.findOne(id);
    Object.assign(episode, dto);
    return episode;
  }

  remove(id: number): void {
    const episode = this.findOne(id);
    this.episodes = this.episodes.filter((e) => e.id !== episode.id);
  }
}