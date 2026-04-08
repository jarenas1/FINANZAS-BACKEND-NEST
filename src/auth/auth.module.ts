import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { User } from 'src/user/entities/user.entity';
import { SequelizeModule } from '@nestjs/sequelize';
import { EmailToken } from './entities/emailToken.entity';
import { PasswordToken } from './entities/passwordToken.entity';

@Module({
  imports: [SequelizeModule.forFeature([EmailToken, PasswordToken, User])],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
