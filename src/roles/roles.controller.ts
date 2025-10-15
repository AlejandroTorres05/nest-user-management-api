import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { RolePermission } from 'src/role-permission/entities/role-permission.entity';
import { AddPermissionDto } from './dto/add-permission.dto';
import { Permission } from 'src/permissions/entities/permission.entity';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post()
  create(@Body() createRoleDto: CreateRoleDto) {
    return this.rolesService.create(createRoleDto);
  }

  @Get()
  findAll() {
    return this.rolesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.rolesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateRoleDto: UpdateRoleDto) {
    return this.rolesService.update(id, updateRoleDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.rolesService.remove(id);
  }

  @Post(':roleId/permissions')
  asingPermission(
    @Param('roleId', ParseIntPipe) roleId: number,
    @Body() body: AddPermissionDto,
  ): Promise <RolePermission | null> {
    return this.rolesService.addPermission(roleId, body.permissionId);
  }

  @Get(':id/permissions')
  async getPermissions(@Param('id', ParseIntPipe) id: number): Promise<Permission[]> {
    return this.rolesService.getPermissions(id);
  }
}
