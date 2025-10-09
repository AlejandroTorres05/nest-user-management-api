import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { RolesService } from './roles.service';
import { Role } from './entities/role.entity';
import { RolePermissionService } from '../role-permission/role-permission.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    findOneBy: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
};

const mockRolePermissionService = {
    assign: jest.fn(),
    findPermissionsByRoleId: jest.fn(),
};

describe('RolesService', () => {
    let service: RolesService;

    const mockRole: Role = {
        id: 1,
        name: 'admin',
        description: 'Administrator role',
        rolePermissions: [],
        users: []
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                RolesService,
                {
                    provide: getRepositoryToken(Role),
                    useValue: mockRepository,
                },
                {
                    provide: RolePermissionService,
                    useValue: mockRolePermissionService,
                },
            ],
        }).compile();

        service = module.get<RolesService>(RolesService);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should create and save a new role', async () => {
            const createRoleDto: CreateRoleDto = {
                name: 'admin',
                description: 'Administrator role',
            };

            mockRepository.create.mockReturnValue(mockRole);
            mockRepository.save.mockResolvedValue(mockRole);

            const result = await service.create(createRoleDto);

            expect(mockRepository.create).toHaveBeenCalledWith(createRoleDto);
            expect(mockRepository.save).toHaveBeenCalledWith(mockRole);
            expect(result).toEqual(mockRole);
        });
    });

    describe('findAll', () => {
        it('should return an array of roles', async () => {
            const roles = [mockRole];
            mockRepository.find.mockResolvedValue(roles);

            const result = await service.findAll();

            expect(mockRepository.find).toHaveBeenCalled();
            expect(result).toEqual(roles);
        });
    });

    describe('findOne', () => {
        it('should return a role by id', async () => {
            mockRepository.findOneBy.mockResolvedValue(mockRole);

            const result = await service.findOne(1);

            expect(mockRepository.findOneBy).toHaveBeenCalledWith({ id: 1 });
            expect(result).toEqual(mockRole);
        });

        it('should return null if role is not found', async () => {
            mockRepository.findOneBy.mockResolvedValue(null);

            const result = await service.findOne(999);

            expect(result).toBeNull();
        });
    });

    describe('update', () => {
        it('should update a role and return the updated entity', async () => {
            const updateRoleDto: UpdateRoleDto = {
                description: 'Updated description',
            };

            const updatedRole = { ...mockRole, ...updateRoleDto };

            mockRepository.update.mockResolvedValue({ affected: 1 });
            mockRepository.findOneBy.mockResolvedValue(updatedRole);

            const result = await service.update(1, updateRoleDto);

            expect(mockRepository.update).toHaveBeenCalledWith(1, updateRoleDto);
            expect(mockRepository.findOneBy).toHaveBeenCalledWith({ id: 1 });
            expect(result).toEqual(updatedRole);
        });

        it('should return null if role to update is not found', async () => {
            const updateRoleDto: UpdateRoleDto = {
                description: 'Updated description',
            };

            mockRepository.update.mockResolvedValue({ affected: 0 });
            mockRepository.findOneBy.mockResolvedValue(null);

            const result = await service.update(999, updateRoleDto);

            expect(result).toBeNull();
        });
    });

    describe('remove', () => {
        it('should delete a role and return its id', async () => {
            mockRepository.delete.mockResolvedValue({ affected: 1 });

            const result = await service.remove(1);

            expect(mockRepository.delete).toHaveBeenCalledWith(1);
            expect(result).toEqual({ id: 1 });
        });

        it('should return null if role to delete is not found', async () => {
            mockRepository.delete.mockResolvedValue({ affected: 0 });

            const result = await service.remove(999);

            expect(result).toBeNull();
        });
    });

    describe('findByName', () => {
        it('should return a role by name', async () => {
            mockRepository.findOneBy.mockResolvedValue(mockRole);

            const result = await service.findByName('admin');

            expect(mockRepository.findOneBy).toHaveBeenCalledWith({ name: 'admin' });
            expect(result).toEqual(mockRole);
        });
    });

    describe('addPermission', () => {
        it('should call rolePermissionService.assign', async () => {
            const rolePermission = { id: 1, roleId: 1, permissionId: 2 };
            mockRolePermissionService.assign.mockResolvedValue(rolePermission);

            const result = await service.addPermission(1, 2);

            expect(mockRolePermissionService.assign).toHaveBeenCalledWith(1, 2);
            expect(result).toEqual(rolePermission);
        });
    });

    describe('getPermissions', () => {
        it('should return permissions for a role', async () => {
            const permissions = [
                { id: 1, name: 'create_user', description: 'Create users' },
            ];
            mockRolePermissionService.findPermissionsByRoleId.mockResolvedValue(permissions);

            const result = await service.getPermissions(1);

            expect(mockRolePermissionService.findPermissionsByRoleId).toHaveBeenCalledWith(1);
            expect(result).toEqual(permissions);
        });
    });
});