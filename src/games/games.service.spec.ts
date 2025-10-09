import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { GamesService } from './games.service';
import { Game } from './entities/game.entity';
import { CreateGameDto } from './dto/create-game.dto';
import { UpdateGameDto } from './dto/update-game.dto';

const mockGameRepository = {
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOneBy: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

describe('GamesService', () => {
  let service: GamesService;

  const mockGame = {
    id: 1,
    name: 'The Legend of Zelda',
    platform: 'Nintendo Switch',
    digital: true,
    user: { id: 1, username: 'johndoe' },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GamesService,
        {
          provide: getRepositoryToken(Game),
          useValue: mockGameRepository,
        },
      ],
    }).compile();

    service = module.get<GamesService>(GamesService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new game', async () => {
      const createGameDto: CreateGameDto = {
        name: 'The Legend of Zelda',
        platform: 'Nintendo Switch',
        digital: true,
      };

      mockGameRepository.create.mockReturnValue(mockGame);
      mockGameRepository.save.mockResolvedValue(mockGame);

      const result = await service.create(createGameDto);

      expect(mockGameRepository.create).toHaveBeenCalledWith(createGameDto);
      expect(mockGameRepository.save).toHaveBeenCalledWith(mockGame);
      expect(result).toEqual(mockGame);
    });
  });

  describe('findAll', () => {
    it('should return all games', async () => {
      const games = [mockGame];
      mockGameRepository.find.mockResolvedValue(games);

      const result = await service.findAll();

      expect(mockGameRepository.find).toHaveBeenCalled();
      expect(result).toEqual(games);
    });
  });

  describe('findOne', () => {
    it('should return a game by id', async () => {
      mockGameRepository.findOneBy.mockResolvedValue(mockGame);

      const result = await service.findOne(1);

      expect(mockGameRepository.findOneBy).toHaveBeenCalledWith({ id: 1 });
      expect(result).toEqual(mockGame);
    });

    it('should return null if game not found', async () => {
      mockGameRepository.findOneBy.mockResolvedValue(null);

      const result = await service.findOne(999);

      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update a game and return the updated entity', async () => {
      const updateGameDto: UpdateGameDto = { name: 'Breath of the Wild', platform: 'Switch' };
      const updatedGame = { ...mockGame, ...updateGameDto };

      mockGameRepository.update.mockResolvedValue({ affected: 1 });
      mockGameRepository.findOneBy.mockResolvedValue(updatedGame);

      const result = await service.update(1, updateGameDto);

      expect(mockGameRepository.update).toHaveBeenCalledWith(1, updateGameDto);
      expect(mockGameRepository.findOneBy).toHaveBeenCalledWith({ id: 1 });
      expect(result).toEqual(updatedGame);
    });

    it('should return null if game to update is not found', async () => {
      const updateGameDto: UpdateGameDto = { name: 'Updated Game' };

      mockGameRepository.update.mockResolvedValue({ affected: 1 });
      mockGameRepository.findOneBy.mockResolvedValue(null);

      const result = await service.update(999, updateGameDto);

      expect(result).toBeNull();
    });
  });

  describe('remove', () => {
    it('should delete a game and return its id', async () => {
      mockGameRepository.delete.mockResolvedValue({ affected: 1 });

      const result = await service.remove(1);

      expect(mockGameRepository.delete).toHaveBeenCalledWith(1);
      expect(result).toEqual({ id: 1 });
    });

    it('should return null if game to delete is not found', async () => {
      mockGameRepository.delete.mockResolvedValue({ affected: 0 });

      const result = await service.remove(999);

      expect(result).toBeNull();
    });
  });
});
