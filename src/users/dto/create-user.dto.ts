import { IsString, Length } from "class-validator";
export class CreateUserDto {
        
        @IsString()
        @Length(1, 100)
        username: string;

        @IsString()
        @Length(1, 250)
        email: string;

        @IsString()
        @Length(0, 250)
        passwordHash: string;

        @IsString()
        @Length(0, 500)
        bio: string;

        @IsString()
        @Length(3, 50)
        roleName: string; 
}