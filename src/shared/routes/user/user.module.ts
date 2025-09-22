import { Module } from '@nestjs/common'
import { UserController } from 'src/shared/routes/user/user.controller'
import { UserRepo } from 'src/shared/routes/user/user.repo'
import { UserService } from 'src/shared/routes/user/user.service'

@Module({
  providers: [UserService, UserRepo],
  controllers: [UserController],
})
export class UserModule {}