import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto, UpdateGameStatusDto } from './dto/update-game.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Game } from './entities/game.entity';
import { Repository } from 'typeorm';

@Injectable()
export class GamesService {
  constructor(
    @InjectRepository(Game)
    private readonly gameRepository: Repository<Game>,
  ){}

  async create(createGameDto: CreateGameDto): Promise<Game> {
    const newGame = this.gameRepository.create(createGameDto);
    return await this.gameRepository.save(newGame);
  }

  async findAll(): Promise<Game[]> {
    return await this.gameRepository.find();
  }

  async findOne (id: number): Promise<Game | null> {
    return await this.gameRepository.findOneBy({id});
  }

  async update(
    id: number,
    updateGameDto: UpdateGameDto
  ): Promise<Game | null> {
    await this.gameRepository.update(id, updateGameDto);
    return await this.gameRepository.findOneBy({id});
  }

  async remove(id: number) {
    const result = await this.gameRepository.delete(id);
    if (result.affected){
      return {id};
    }
    return null;
  }

  async updateStatus(id: number, dto: UpdateGameStatusDto) {
    const game = await this.gameRepository.findOneBy({id});
    if (!game) {
      throw new NotFoundException('Game not found');
    }

    game.state = dto.state;
    return await this.gameRepository.save(game);
  }
}
