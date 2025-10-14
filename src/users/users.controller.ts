import { Body, Controller, Post, Get, Param, Patch, Delete, HttpCode, HttpStatus, InternalServerErrorException } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService){}

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() createUserDto: CreateUserDto) {
        return this.usersService.create(createUserDto); 
    }

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll(){
        return this.usersService.findAll();
    }

    @Get(':id')
    @HttpCode(HttpStatus.OK)
    findOne(@Param('id') id: string){
        return this.usersService.findOne(+id);
    }

    @Patch(':id')
    @HttpCode(HttpStatus.OK)
    async update(
        @Param('id') id: string ,
        @Body() updateUserDto: UpdateUserDto
    ){
        try{
            return this.usersService.update(+id, updateUserDto);
        } catch (error){
            throw new InternalServerErrorException('Failed to update user',{
                cause: error,
                description: 'An error occurred while updating the user in the database.',
            });
        }
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string){
        return this.usersService.remove(+id);
    }

    @Post(':userId/assign-role/:roleId')
    @HttpCode(HttpStatus.OK)
    async assignRole (
        @Param('userId') userId: string,
        @Param('roleId') roleId: string
    ){
        return this.usersService.assignRole(+userId, +roleId);
    }

    @Get(':id/roles')
    @HttpCode(HttpStatus.OK)
    async getRoles (@Param('id') id: string){   
        return this.usersService.getRoles(+id);
    }

    @Post(':userId/add-game/:gameId')
    @HttpCode(HttpStatus.OK)
    async addGame (
        @Param('userId') userId: string,
        @Param('gameId') gameId: string,
    ){
        return this.usersService.addGame(+userId, +gameId);
    }

    @Get(':id/games')
    @HttpCode(HttpStatus.OK)
    async getGames (@Param('id') id: string){
        return await this.usersService.getGames(+id);
    }
}
