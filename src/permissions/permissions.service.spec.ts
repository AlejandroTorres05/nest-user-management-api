import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PermissionsService } from './permissions.service';
import { Permission } from './entities/permission.entity';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';

describe('PermissionsService', () => {
  let service: PermissionsService;
  let repository: Repository<Permission>;

  const mockPermission: Permission = {
    id: 1,
    name: 'READ_USERS',
    description: 'Permission to read users',
    rolePermissions: []
  };

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOneBy: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PermissionsService,
        {
          provide: getRepositoryToken(Permission),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<PermissionsService>(PermissionsService);
    repository = module.get<Repository<Permission>>(getRepositoryToken(Permission));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create and save a new permission', async () => {
      const createPermissionDto: CreatePermissionDto = {
        name: 'READ_USERS',
        description: 'Permission to read users',
      };

      mockRepository.create.mockReturnValue(mockPermission);
      mockRepository.save.mockResolvedValue(mockPermission);

      const result = await service.create(createPermissionDto);

      expect(repository.create).toHaveBeenCalledWith(createPermissionDto);
      expect(repository.save).toHaveBeenCalledWith(mockPermission);
      expect(result).toEqual(mockPermission);
    });
  });

  describe('findAll', () => {
    it('should return an array of permissions', async () => {
      const permissions = [mockPermission];
      mockRepository.find.mockResolvedValue(permissions);

      const result = await service.findAll();

      expect(repository.find).toHaveBeenCalled();
      expect(result).toEqual(permissions);
    });

    it('should return an empty array when no permissions exist', async () => {
      mockRepository.find.mockResolvedValue([]);

      const result = await service.findAll();

      expect(result).toEqual([]);
    });
  });

  describe('findOne', () => {
    it('should return a permission by id', async () => {
      mockRepository.findOneBy.mockResolvedValue(mockPermission);

      const result = await service.findOne(1);

      expect(repository.findOneBy).toHaveBeenCalledWith({ id: 1 });
      expect(result).toEqual(mockPermission);
    });

    it('should return null if permission is not found', async () => {
      mockRepository.findOneBy.mockResolvedValue(null);

      const result = await service.findOne(999);

      expect(repository.findOneBy).toHaveBeenCalledWith({ id: 999 });
      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update a permission and return the updated entity', async () => {
      const updatePermissionDto: UpdatePermissionDto = {
        description: 'Updated description',
      };

      const updatedPermission = { ...mockPermission, ...updatePermissionDto };

      mockRepository.update.mockResolvedValue({ affected: 1 });
      mockRepository.findOneBy.mockResolvedValue(updatedPermission);

      const result = await service.update(1, updatePermissionDto);

      expect(repository.update).toHaveBeenCalledWith(1, updatePermissionDto);
      expect(repository.findOneBy).toHaveBeenCalledWith({ id: 1 });
      expect(result).toEqual(updatedPermission);
    });

    it('should return null if permission to update is not found', async () => {
      const updatePermissionDto: UpdatePermissionDto = {
        description: 'Updated description',
      };

      mockRepository.update.mockResolvedValue({ affected: 0 });
      mockRepository.findOneBy.mockResolvedValue(null);

      const result = await service.update(999, updatePermissionDto);

      expect(result).toBeNull();
    });
  });

  describe('remove', () => {
    it('should delete a permission and return its id', async () => {
      mockRepository.delete.mockResolvedValue({ affected: 1 });

      const result = await service.remove(1);

      expect(repository.delete).toHaveBeenCalledWith(1);
      expect(result).toEqual({ id: 1 });
    });

    it('should return null if permission to delete is not found', async () => {
      mockRepository.delete.mockResolvedValue({ affected: 0 });

      const result = await service.remove(999);

      expect(repository.delete).toHaveBeenCalledWith(999);
      expect(result).toBeNull();
    });
  });
});