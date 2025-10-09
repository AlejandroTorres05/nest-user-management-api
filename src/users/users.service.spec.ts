import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { RolesService } from '../roles/roles.service';
import { GamesService } from '../games/games.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

const mockUserRepository = {
        create: jest.fn(),
        save: jest.fn(),
        find: jest.fn(),
        findOne: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
};

const mockRolesService = {
        findByName: jest.fn(),
        findOne: jest.fn(),
};

const mockGamesService = {
        findOne: jest.fn(),
};

describe('UsersService', () => {
        let service: UsersService;

        const mockUser = {
                id: 1,
                username: 'johndoe',
                email: 'john@example.com',
                passwordHash: 'hashedpassword123',
                bio: 'Test user bio',
                roleName: 'admin',
                role: { id: 1, name: 'admin', description: 'Admin role' },
        };

        beforeEach(async () => {
                const module: TestingModule = await Test.createTestingModule({
                        providers: [
                                UsersService,
                                {
                                        provide: getRepositoryToken(User),
                                        useValue: mockUserRepository,
                                },
                                { provide: RolesService, useValue: mockRolesService },
                                { provide: GamesService, useValue: mockGamesService },
                        ],
                }).compile();

                service = module.get<UsersService>(UsersService);
        });

        afterEach(() => {
                jest.clearAllMocks();
        });

        it('should be defined', () => {
                expect(service).toBeDefined();
        });

        describe('create', () => {
                it('should create a new user with role', async () => {
                        const createUserDto: CreateUserDto = {
                                username: 'johndoe',
                                email: 'john@example.com',
                                passwordHash: 'hashedpassword123',
                                bio: 'Test user bio',
                                roleName: 'admin',
                        };

                        mockRolesService.findByName.mockResolvedValue(mockUser.role);
                        mockUserRepository.create.mockReturnValue(mockUser);
                        mockUserRepository.save.mockResolvedValue(mockUser);

                        const result = await service.create(createUserDto);

                        expect(mockRolesService.findByName).toHaveBeenCalledWith('admin');
                        expect(mockUserRepository.create).toHaveBeenCalledWith({
                                ...createUserDto,
                                role: mockUser.role,
                        });
                        expect(result).toEqual(mockUser);
                });

                it('should throw error if role not found', async () => {
                        const createUserDto: CreateUserDto = {
                                username: 'johndoe',
                                email: 'john@example.com',
                                passwordHash: 'hashedpassword123',
                                bio: 'Test user bio',
                                roleName: 'invalid',
                        };

                        mockRolesService.findByName.mockResolvedValue(null);

                        await expect(service.create(createUserDto)).rejects.toThrow('Role not found');
                });
        });

        describe('findAll', () => {
                it('should return all users', async () => {
                        const users = [mockUser];
                        mockUserRepository.find.mockResolvedValue(users);

                        const result = await service.findAll();

                        expect(mockUserRepository.find).toHaveBeenCalled();
                        expect(result).toEqual(users);
                });
        });

        describe('findOne', () => {
                it('should return a user by id', async () => {
                        mockUserRepository.findOne.mockResolvedValue(mockUser);

                        const result = await service.findOne(1);

                        expect(mockUserRepository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
                        expect(result).toEqual(mockUser);
                });
        });

        describe('update', () => {
                it('should update a user and return the updated entity', async () => {
                        const updateUserDto: UpdateUserDto = { username: 'janedoe', bio: 'Updated bio' };
                        const updatedUser = { ...mockUser, ...updateUserDto };

                        mockUserRepository.update.mockResolvedValue({ affected: 1 });
                        mockUserRepository.findOne.mockResolvedValue(updatedUser);

                        const result = await service.update(1, updateUserDto);

                        expect(mockUserRepository.update).toHaveBeenCalledWith(1, updateUserDto);
                        expect(result).toEqual(updatedUser);
                });
        });

        describe('remove', () => {
                it('should delete a user and return its id', async () => {
                        mockUserRepository.delete.mockResolvedValue({ affected: 1 });

                        const result = await service.remove(1);

                        expect(mockUserRepository.delete).toHaveBeenCalledWith(1);
                        expect(result).toEqual({ id: 1 });
                });

                it('should return null if user to delete is not found', async () => {
                        mockUserRepository.delete.mockResolvedValue({ affected: 0 });

                        const result = await service.remove(999);

                        expect(result).toBeNull();
                });
        });

        describe('assignRole', () => {
                it('should assign a role to a user', async () => {
                        const userId = 1;
                        const roleId = 2;
                        const newRole = { id: 2, name: 'user', description: 'User role' };
                        const updatedUser = { ...mockUser, role: newRole };

                        mockUserRepository.findOne.mockResolvedValue(mockUser);
                        mockRolesService.findOne.mockResolvedValue(newRole);
                        mockUserRepository.save.mockResolvedValue(updatedUser);

                        const result = await service.assignRole(userId, roleId);

                        expect(mockUserRepository.findOne).toHaveBeenCalledWith({ where: { id: userId } });
                        expect(mockRolesService.findOne).toHaveBeenCalledWith(roleId);
                        expect(mockUserRepository.save).toHaveBeenCalled();
                        expect(result).toEqual(updatedUser);
                });

                it('should throw error if user not found', async () => {
                        mockUserRepository.findOne.mockResolvedValue(null);

                        await expect(service.assignRole(999, 1)).rejects.toThrow('User not found');
                });

                it('should throw error if role not found', async () => {
                        mockUserRepository.findOne.mockResolvedValue(mockUser);
                        mockRolesService.findOne.mockResolvedValue(null);

                        await expect(service.assignRole(1, 999)).rejects.toThrow('Role not found');
                });
        });

        describe('getRoles', () => {
                it('should return the role of a user', async () => {
                        mockUserRepository.findOne.mockResolvedValue(mockUser);

                        const result = await service.getRoles(1);

                        expect(mockUserRepository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
                        expect(result).toEqual(mockUser.role);
                });

                it('should throw error if user not found', async () => {
                        mockUserRepository.findOne.mockResolvedValue(null);

                        await expect(service.getRoles(999)).rejects.toThrow('User not found');
                });
        });

        describe('addGame', () => {
                it('should add a game to a user', async () => {
                        const userId = 1;
                        const gameId = 1;
                        const mockGame = {
                                id: 1,
                                name: 'The Legend of Zelda',
                                platform: 'Nintendo Switch',
                                digital: true,
                        };
                        const mockUserWithGames = {
                                ...mockUser,
                                games: [],
                        };
                        const updatedUser = {
                                ...mockUserWithGames,
                                games: [mockGame],
                        };

                        mockUserRepository.findOne.mockResolvedValue(mockUserWithGames);
                        mockGamesService.findOne.mockResolvedValue(mockGame);
                        mockUserRepository.save.mockResolvedValue(updatedUser);

                        const result = await service.addGame(userId, gameId);

                        expect(mockUserRepository.findOne).toHaveBeenCalledWith({
                                where: { id: userId },
                                relations: ['games'],
                        });
                        expect(mockGamesService.findOne).toHaveBeenCalledWith(gameId);
                        expect(mockUserRepository.save).toHaveBeenCalled();
                        expect(result).toEqual(updatedUser);
                });

                it('should throw error if user not found', async () => {
                        mockUserRepository.findOne.mockResolvedValue(null);

                        await expect(service.addGame(999, 1)).rejects.toThrow('User not found');
                });

                it('should throw error if game not found', async () => {
                        const mockUserWithGames = {
                                ...mockUser,
                                games: [],
                        };
                        mockUserRepository.findOne.mockResolvedValue(mockUserWithGames);
                        mockGamesService.findOne.mockResolvedValue(null);

                        await expect(service.addGame(1, 999)).rejects.toThrow('Game not found');
                });
        });

        describe('getGames', () => {
                it('should return the games of a user', async () => {
                        const mockGame = {
                                id: 1,
                                name: 'The Legend of Zelda',
                                platform: 'Nintendo Switch',
                                digital: true,
                        };
                        const mockUserWithGames = {
                                ...mockUser,
                                games: [mockGame],
                        };

                        mockUserRepository.findOne.mockResolvedValue(mockUserWithGames);

                        const result = await service.getGames(1);

                        expect(mockUserRepository.findOne).toHaveBeenCalledWith({
                                where: { id: 1 },
                                relations: ['games'],
                        });
                        expect(result).toEqual([mockGame]);
                });

                it('should throw error if user not found', async () => {
                        mockUserRepository.findOne.mockResolvedValue(null);

                        await expect(service.getGames(999)).rejects.toThrow('User not found');
                });
        });
});