import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './entities/user.entity';
import { Role } from './entities/role.entity';
import { EmailToken } from 'src/auth/entities/emailToken.entity';
import { PasswordToken } from 'src/auth/entities/passwordToken.entity';
import { Account } from 'src/account/entities/account.entity';
import { Transaction } from 'src/transaction/entities/transaction.entity';

@Module({
  imports: [
    SequelizeModule.forFeature([
      User,
      Role,
      EmailToken,
      PasswordToken,
      Account,
      Transaction,
    ]),
  ],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
