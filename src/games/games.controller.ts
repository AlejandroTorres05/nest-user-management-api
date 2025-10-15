import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseIntPipe } from '@nestjs/common';
import { GamesService } from './games.service';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto, UpdateGameStatusDto } from './dto/update-game.dto';
import { FilterGameDto } from './dto/filter-game.dto';

@Controller('games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) {}

  @Post()
  create(@Body() createGameDto: CreateGameDto) {
    return this.gamesService.create(createGameDto);
  }

  //Query parameters case 
  //Use examples: GET /games?status=IN_PROGRESS, GET /games?status=COMPLETED
  @Get()
  findAll(@Query() filterDto?: FilterGameDto) {
    if (filterDto){
      return this.gamesService.filterByStatus(filterDto);
    }
    return this.gamesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.gamesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateGameDto: UpdateGameDto) {
    return this.gamesService.update(id, updateGameDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.gamesService.remove(id);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateGameStatusDto,
  ){
    return this.gamesService.updateStatus(id, dto);
  }
}
