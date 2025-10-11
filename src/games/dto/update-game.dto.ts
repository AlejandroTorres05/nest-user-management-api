import { PartialType } from '@nestjs/mapped-types';
import { CreateGameDto } from './create-game.dto';
import { GameStatus } from '../enums';

export class UpdateGameDto extends PartialType(CreateGameDto) {}

export class UpdateGameStatusDto {
    state: GameStatus;
}
