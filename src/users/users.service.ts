import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { RolesService } from '../roles/roles.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GamesService } from 'src/games/games.service';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private rolesService: RolesService,
        private gamesservice: GamesService,
    ) {}

    async create(createUserDto: CreateUserDto) {
        const role = await this.rolesService.findByName(createUserDto.roleName);
        if (!role) {
            throw new Error('Role not found');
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

    findOne(id: number) {
        return this.userRepository.findOne({ where: { id } });
    }

    async update(id: number, updateUserDto: UpdateUserDto) {
        await this.userRepository.update(id, updateUserDto);
        return this.findOne(id);
    }

    async remove(id: number) {
        const result = await this.userRepository.delete(id);
        if (result.affected) {
            return { id };
        }
        return null;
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