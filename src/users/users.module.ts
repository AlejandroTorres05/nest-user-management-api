import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { RolesModule } from 'src/roles/roles.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { GamesModule } from 'src/games/games.module';
import { LoggerModule } from 'src/common/logger/logger.module';

@Module({
    controllers: [UsersController],
    providers: [UsersService],
    imports: [
        TypeOrmModule.forFeature([User]),
        GamesModule,
        RolesModule,
        LoggerModule
    ],
})
export class UsersModule {}