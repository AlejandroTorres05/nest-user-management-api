import { IsInt } from 'class-validator';

export class AddPermissionDto {
  @IsInt()
  permissionId: number;
}
