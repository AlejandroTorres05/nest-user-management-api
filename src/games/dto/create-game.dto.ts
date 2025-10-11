import { GameStatus } from "../enums";

export class CreateGameDto {
    name: string;
    platform: string;
    digital: boolean;
    state?: GameStatus;
}
