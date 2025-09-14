import { Module } from '@nestjs/common'
import { RoleController } from 'src/shared/routes/role/role.controller'
import { RoleRepo } from 'src/shared/routes/role/role.repo'
import { RoleService } from 'src/shared/routes/role/role.service'

@Module({
  providers: [RoleService, RoleRepo],
  controllers: [RoleController],
  exports: [RoleService],
})
export class RoleModule {}