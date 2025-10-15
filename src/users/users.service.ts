import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { RolesService } from '../roles/roles.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GamesService } from 'src/games/games.service';
import { RoleNotFoundException, UserNotFoundException } from 'src/common/exceptions';
import { AppLogger } from 'src/common/logger/logger.service';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private rolesService: RolesService,
        private gamesservice: GamesService,
        private readonly logger: AppLogger,
    ) {}

    async create(createUserDto: CreateUserDto) {
        this.logger.debug(`Creating user with email: ${createUserDto.email}`);
        const role = await this.rolesService.findByName(createUserDto.roleName);
        if (!role) {
            this.logger.debug(
                `Role not found: ${createUserDto.roleName} while creating user with email: ${createUserDto.email}`,
            );
            throw new RoleNotFoundException(createUserDto.roleName);
        }

        const newUser = this.userRepository.create({
            ...createUserDto,
            role,
        });
        return await this.userRepository.save(newUser);
    }

    findAll() {
        return this.userRepository.find();
    }

    async findOne(id: number) {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new UserNotFoundException(id);
        }
        return user;
    }

    async update(id: number, updateUserDto: UpdateUserDto) {
        const userExist = await this.userRepository.findOne({ where: { id } });
        if (!userExist) {
            throw new UserNotFoundException(id);
        }
        await this.userRepository.update(id, updateUserDto);
        return this.findOne(id);
    }

    async remove(id: number) {
        const result = await this.userRepository.delete(id);
        if (!result.affected || result.affected === 0) {
            throw new UserNotFoundException(id);
        }
    }

    async assignRole (userId: number, roleId: number){
        const user = await this.userRepository.findOne({where: {id: userId}});
        if (!user) throw new Error('User not found');

        const role = await this.rolesService.findOne(roleId);
        if (!role) throw new Error('Role not found');

        user.role = role;
        return this.userRepository.save(user);
    }

    async getRoles (userId: number){
        const user = await this.userRepository.findOne({where: {id: userId}});
        if (!user) throw new Error('User not found');

        return user.role;
    }

    async addGame (
        userId: number, 
        gameId: number
    ): Promise<User> {
        const user = await this.userRepository.findOne({
            where: { id: userId },
            relations: ['games'],
        });
        if (!user) throw new Error('User not found');

        const game = await this.gamesservice.findOne(gameId);
        if (!game) throw new Error('Game not found');

        user.games.push(game);
        return this.userRepository.save(user);
    }

    async getGames (userId: number) {
        const user = await this.userRepository.findOne({where: {id: userId}, relations: ['games'],});
        if (!user) throw new Error('User not found');

        return user.games;
    }
}