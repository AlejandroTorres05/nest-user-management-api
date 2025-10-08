import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateRolePermissionDto } from './dto/create-role-permission.dto';
import { UpdateRolePermissionDto } from './dto/update-role-permission.dto';
import { RolePermission } from './entities/role-permission.entity';
import { Repository } from 'typeorm';
import { Permission } from 'src/permissions/entities/permission.entity';

@Injectable()
export class RolePermissionService {
  
  constructor(
    @InjectRepository(RolePermission)
    private readonly rolePermissionRepo: Repository<RolePermission>,
  ){}
  
  async assign(roleId: number, permissionId: number): Promise<RolePermission> {
    const rolePermission = this.rolePermissionRepo.create({
      role: { id: roleId },
      permission: { id: permissionId },
    });
    return this.rolePermissionRepo.save(rolePermission);
  }

  async unassign(id: number): Promise<void> {
    await this.rolePermissionRepo.delete(id);
  }

  async findAll(): Promise<RolePermission[]> {
    return this.rolePermissionRepo.find({
      relations: ['role', 'permission'],
    });
  }

  async findPermissionsByRoleId(roleId: number): Promise<Permission[]> {
  const rolePermissions = await this.rolePermissionRepo.find({
    where: { role: { id: roleId } },
    relations: ['permission'],
  });

  return rolePermissions.map(rp => rp.permission);
}

}
