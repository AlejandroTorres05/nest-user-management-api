import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { RolePermissionService } from './role-permission.service';
import { RolePermission } from './entities/role-permission.entity';

const mockRepository = {
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOne: jest.fn(),
  findOneBy: jest.fn(),
  delete: jest.fn(),
};

describe('RolePermissionService', () => {
  let service: RolePermissionService;

  const mockRolePermission = {
    id: 1,
    roleId: 1,
    permissionId: 2,
    role: { id: 1, name: 'admin', description: 'Admin role' },
    permission: { id: 2, name: 'create_user', description: 'Create users' },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RolePermissionService,
        {
          provide: getRepositoryToken(RolePermission),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<RolePermissionService>(RolePermissionService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('assign', () => {
    it('should assign a permission to a role', async () => {
      mockRepository.create.mockReturnValue(mockRolePermission);
      mockRepository.save.mockResolvedValue(mockRolePermission);

      const result = await service.assign(1, 2);

      expect(mockRepository.create).toHaveBeenCalledWith({
        role: { id: 1 },
        permission: { id: 2 },
      });
      expect(mockRepository.save).toHaveBeenCalledWith(mockRolePermission);
      expect(result).toEqual(mockRolePermission);
    });
  });

  describe('unassign', () => {
    it('should delete a role-permission relation', async () => {
      mockRepository.delete.mockResolvedValue({ affected: 1 });

      await service.unassign(1);

      expect(mockRepository.delete).toHaveBeenCalledWith(1);
    });
  });

  describe('findAll', () => {
    it('should return all role-permission relations with relations', async () => {
      const rolePermissions = [mockRolePermission];
      mockRepository.find.mockResolvedValue(rolePermissions);

      const result = await service.findAll();

      expect(mockRepository.find).toHaveBeenCalledWith({
        relations: ['role', 'permission'],
      });
      expect(result).toEqual(rolePermissions);
    });
  });

  describe('findPermissionsByRoleId', () => {
    it('should return permissions for a specific role', async () => {
      const rolePermissions = [mockRolePermission];
      mockRepository.find.mockResolvedValue(rolePermissions);

      const result = await service.findPermissionsByRoleId(1);

      expect(mockRepository.find).toHaveBeenCalledWith({
        where: { role: { id: 1 } },
        relations: ['permission'],
      });
      expect(result).toEqual([mockRolePermission.permission]);
    });

    it('should return empty array if role has no permissions', async () => {
      mockRepository.find.mockResolvedValue([]);

      const result = await service.findPermissionsByRoleId(999);

      expect(result).toEqual([]);
    });
  });
});
