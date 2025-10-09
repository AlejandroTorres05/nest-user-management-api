import { Test, TestingModule } from '@nestjs/testing';
import { GamesController } from './games.controller';
import { GamesService } from './games.service';

describe('GamesController', () => {
  let controller: GamesController;

  const mockGamesService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  const mockGame = {
    id: 1,
    name: 'The Legend of Zelda',
    platform: 'Nintendo Switch',
    digital: true,
    user: { id: 1, username: 'johndoe' },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GamesController],
      providers: [
        { provide: GamesService, useValue: mockGamesService },
      ],
    }).compile();

    controller = module.get<GamesController>(GamesController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new game', async () => {
      const createGameDto = {
        name: 'The Legend of Zelda',
        platform: 'Nintendo Switch',
        digital: true,
      };

      mockGamesService.create.mockResolvedValue(mockGame);

      const result = await controller.create(createGameDto);

      expect(mockGamesService.create).toHaveBeenCalledWith(createGameDto);
      expect(result).toEqual(mockGame);
    });
  });

  describe('findAll', () => {
    it('should return all games', async () => {
      const games = [mockGame];
      mockGamesService.findAll.mockResolvedValue(games);

      const result = await controller.findAll();

      expect(mockGamesService.findAll).toHaveBeenCalled();
      expect(result).toEqual(games);
    });
  });

  describe('findOne', () => {
    it('should return a game by id', async () => {
      mockGamesService.findOne.mockResolvedValue(mockGame);

      const result = await controller.findOne('1');

      expect(mockGamesService.findOne).toHaveBeenCalledWith(1);
      expect(result).toEqual(mockGame);
    });
  });

  describe('update', () => {
    it('should update a game', async () => {
      const updateGameDto = { name: 'Breath of the Wild', platform: 'Switch' };
      const updatedGame = { ...mockGame, ...updateGameDto };

      mockGamesService.update.mockResolvedValue(updatedGame);

      const result = await controller.update('1', updateGameDto);

      expect(mockGamesService.update).toHaveBeenCalledWith(1, updateGameDto);
      expect(result).toEqual(updatedGame);
    });
  });

  describe('remove', () => {
    it('should delete a game', async () => {
      mockGamesService.remove.mockResolvedValue({ id: 1 });

      const result = await controller.remove('1');

      expect(mockGamesService.remove).toHaveBeenCalledWith(1);
      expect(result).toEqual({ id: 1 });
    });
  });
});
