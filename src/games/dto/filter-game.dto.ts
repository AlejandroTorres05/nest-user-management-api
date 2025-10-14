import { GameStatus } from "../enums";

export class FilterGameDto {
  status?: GameStatus;
}

//It is possible to add more atributes to make stronger filters
//One for each parameter or make queries with more than one atributes
