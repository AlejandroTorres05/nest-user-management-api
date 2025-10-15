import { 
    IsString, 
    IsBoolean, 
    IsEnum, 
    IsOptional, 
    Length 
} from 'class-validator';
import { GameStatus } from "../enums";

export class CreateGameDto {

    @IsString()
    @Length(1, 100)
    name: string;

    @IsString()
    @Length(1, 50)
    platform: string;

    @IsBoolean()
    digital: boolean;

    @IsOptional()
    @IsEnum(GameStatus)
    state?: GameStatus;
}
