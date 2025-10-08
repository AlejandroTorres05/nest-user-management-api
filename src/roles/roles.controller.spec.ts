import { Test, TestingModule } from '@nestjs/testing';
import { RolesController } from './roles.controller';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { AddPermissionDto } from './dto/add-permission.dto';

describe('RolesController', () => {
    let controller: RolesController;
    let service: RolesService;

    const mockRolesService = {
        create: jest.fn(),
        findAll: jest.fn(),
        findOne: jest.fn(),
        update: jest.fn(),
        remove: jest.fn(),
        addPermission: jest.fn(),
        getPermissions: jest.fn(),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [RolesController],
            providers: [{ provide: RolesService, useValue: mockRolesService }],
        }).compile();

        controller = module.get<RolesController>(RolesController);
        service = module.get<RolesService>(RolesService);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });

    describe('create', () => {
        it('should call rolesService.create with correct data', async () => {
            const dto: CreateRoleDto = {
                name: 'admin',
                description: 'Administrator role',
            };
            const result = { id: 1, ...dto, rolePermissions: [] };
            mockRolesService.create.mockResolvedValue(result);

            expect(await controller.create(dto)).toEqual(result);
            expect(service.create).toHaveBeenCalledWith(dto);
        });
    });

    describe('findAll', () => {
        it('should return all roles', async () => {
            const result = [
                { id: 1, name: 'admin', description: 'desc', rolePermissions: [] },
                { id: 2, name: 'user', description: 'desc', rolePermissions: [] },
            ];
            mockRolesService.findAll.mockResolvedValue(result);

            expect(await controller.findAll()).toEqual(result);
            expect(service.findAll).toHaveBeenCalled();
        });
    });

    describe('findOne', () => {
        it('should return a role by id', async () => {
            const result = { id: 1, name: 'admin', description: 'desc', rolePermissions: [] };
            mockRolesService.findOne.mockResolvedValue(result);

            expect(await controller.findOne('1')).toEqual(result);
            expect(service.findOne).toHaveBeenCalledWith(1);
        });
    });

    describe('update', () => {
        it('should update a role and return the updated entity', async () => {
            const dto: UpdateRoleDto = { description: 'actualizado' };
            const result = { id: 1, name: 'admin', description: 'actualizado', rolePermissions: [] };
            mockRolesService.update.mockResolvedValue(result);

            expect(await controller.update('1', dto)).toEqual(result);
            expect(service.update).toHaveBeenCalledWith(1, dto);
        });
    });

    describe('remove', () => {
        it('should remove the role and return the id', async () => {
            const result = { id: 1 };
            mockRolesService.remove.mockResolvedValue(result);

            expect(await controller.remove('1')).toEqual(result);
            expect(service.remove).toHaveBeenCalledWith(1);
        });
    });

    describe('asingPermission', () => {
        it('should assign a permission to a role', async () => {
            const dto: AddPermissionDto = { permissionId: 2 };
            const result = { id: 1, roleId: 1, permissionId: 2 };
            mockRolesService.addPermission.mockResolvedValue(result);

            expect(await controller.asingPermission(1, dto)).toEqual(result);
            expect(service.addPermission).toHaveBeenCalledWith(1, 2);
        });
    });

    describe('getPermissions', () => {
        it('should return permissions for a role', async () => {
            const result = [
                { id: 1, name: 'create_user', description: 'Create users', rolePermissions: [] },
            ];
            mockRolesService.getPermissions.mockResolvedValue(result);

            expect(await controller.getPermissions(1)).toEqual(result);
            expect(service.getPermissions).toHaveBeenCalledWith(1);
        });
    });
});