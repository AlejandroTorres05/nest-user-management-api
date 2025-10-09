import { Body, Controller, Post, Get, Param, Patch, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService){}

    @Post()
    create(@Body() createUserDto: CreateUserDto) {
        return this.usersService.create(createUserDto); 
    }

    @Get()
    findAll(){
        return this.usersService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string){
        return this.usersService.findOne(+id);
    }

    @Patch(':id')
    update(@Param('id') id: string ,@Body() updateUserDto: UpdateUserDto){
        return this.usersService.update(+id, updateUserDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string){
        return this.usersService.remove(+id);
    }

    @Post(':userId/assign-role/:roleId')
    async assignRole (
        @Param('userId') userId: string,
        @Param('roleId') roleId: string
    ){
        return this.usersService.assignRole(+userId, +roleId);
    }

    @Get(':id/roles')
    async getRoles (@Param('id') id: string){
        return this.usersService.getRoles(+id);
    }

    @Post(':userId/add-game/:gameId')
    async addGame (
        @Param('userId') userId: string,
        @Param('gameId') gameId: string,
    ){
        return this.usersService.addGame(+userId, +gameId);
    }

    @Get(':id/games')
    async getGames (@Param('id') id: string){
        return this.usersService.getGames(+id);
    }
}
