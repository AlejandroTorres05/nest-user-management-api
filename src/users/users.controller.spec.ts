import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

describe('UsersController', () => {
        let controller: UsersController;

        const mockUsersService = {
                create: jest.fn(),
                findAll: jest.fn(),
                findOne: jest.fn(),
                update: jest.fn(),
                remove: jest.fn(),
                assignRole: jest.fn(),
                getRoles: jest.fn(),
                addGame: jest.fn(),
                getGames: jest.fn(),
        };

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
                        controllers: [UsersController],
                        providers: [
                                { provide: UsersService, useValue: mockUsersService },
                        ],
                }).compile();

                controller = module.get<UsersController>(UsersController);
        });

        afterEach(() => {
                jest.clearAllMocks();
        });

        it('should be defined', () => {
                expect(controller).toBeDefined();
        });

        describe('create', () => {
                it('should create a new user', async () => {
                        const createUserDto = {
                                username: 'johndoe',
                                email: 'john@example.com',
                                passwordHash: 'hashedpassword123',
                                bio: 'Test user bio',
                                roleName: 'admin',
                        };

                        mockUsersService.create.mockResolvedValue(mockUser);

                        const result = await controller.create(createUserDto);

                        expect(mockUsersService.create).toHaveBeenCalledWith(createUserDto);
                        expect(result).toEqual(mockUser);
                });
        });

        describe('findAll', () => {
                it('should return all users', async () => {
                        const users = [mockUser];
                        mockUsersService.findAll.mockResolvedValue(users);

                        const result = await controller.findAll();

                        expect(mockUsersService.findAll).toHaveBeenCalled();
                        expect(result).toEqual(users);
                });
        });

        describe('findOne', () => {
                it('should return a user by id', async () => {
                        mockUsersService.findOne.mockResolvedValue(mockUser);

                        const result = await controller.findOne('1');

                        expect(mockUsersService.findOne).toHaveBeenCalledWith(1);
                        expect(result).toEqual(mockUser);
                });
        });

        describe('update', () => {
                it('should update a user', async () => {
                        const updateUserDto = { username: 'janedoe', bio: 'Updated bio' };
                        const updatedUser = { ...mockUser, ...updateUserDto };

                        mockUsersService.update.mockResolvedValue(updatedUser);

                        const result = await controller.update('1', updateUserDto);

                        expect(mockUsersService.update).toHaveBeenCalledWith(1, updateUserDto);
                        expect(result).toEqual(updatedUser);
                });
        });

        describe('remove', () => {
                it('should delete a user', async () => {
                        mockUsersService.remove.mockResolvedValue({ id: 1 });

                        const result = await controller.remove('1');

                        expect(mockUsersService.remove).toHaveBeenCalledWith(1);
                        expect(result).toEqual({ id: 1 });
                });
        });

        describe('assignRole', () => {
                it('should assign a role to a user', async () => {
                        const updatedUser = { ...mockUser, role: { id: 2, name: 'user', description: 'User role' } };
                        mockUsersService.assignRole.mockResolvedValue(updatedUser);

                        const result = await controller.assignRole('1', '2');

                        expect(mockUsersService.assignRole).toHaveBeenCalledWith(1, 2);
                        expect(result).toEqual(updatedUser);
                });
        });

        describe('getRoles', () => {
                it('should return the role of a user', async () => {
                        mockUsersService.getRoles.mockResolvedValue(mockUser.role);

                        const result = await controller.getRoles('1');

                        expect(mockUsersService.getRoles).toHaveBeenCalledWith(1);
                        expect(result).toEqual(mockUser.role);
                });
        });

        describe('addGame', () => {
                it('should add a game to a user', async () => {
                        const mockGame = {
                                id: 1,
                                name: 'The Legend of Zelda',
                                platform: 'Nintendo Switch',
                                digital: true,
                        };
                        const updatedUser = {
                                ...mockUser,
                                games: [mockGame],
                        };

                        mockUsersService.addGame.mockResolvedValue(updatedUser);

                        const result = await controller.addGame('1', '1');

                        expect(mockUsersService.addGame).toHaveBeenCalledWith(1, 1);
                        expect(result).toEqual(updatedUser);
                });
        });

        describe('getGames', () => {
                it('should return the games of a user', async () => {
                        const mockGames = [
                                {
                                        id: 1,
                                        name: 'The Legend of Zelda',
                                        platform: 'Nintendo Switch',
                                        digital: true,
                                },
                                {
                                        id: 2,
                                        name: 'Super Mario Odyssey',
                                        platform: 'Nintendo Switch',
                                        digital: false,
                                },
                        ];

                        mockUsersService.getGames.mockResolvedValue(mockGames);

                        const result = await controller.getGames('1');

                        expect(mockUsersService.getGames).toHaveBeenCalledWith(1);
                        expect(result).toEqual(mockGames);
                });
        });
});