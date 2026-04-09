import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from 'src/user/entities/user.entity';
import { InjectModel } from '@nestjs/sequelize';
import { hash } from 'bcryptjs';
import { CreationAttributes } from 'sequelize';
import { EmailToken } from './entities/emailToken.entity';
import { randomBytes } from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User)
    private readonly userModel: typeof User,

    @InjectModel(EmailToken)
    private readonly emailTokenModel: typeof EmailToken,
  ) {}

  async registerUser(createUserDto: CreateUserDto) {
    try {
      const existingUser = await this.userModel.findOne({
        where: { email: createUserDto.email },
      });

      if (existingUser) {
        throw new ConflictException('Email already in use');
      }

      const hashedPassword = await this.hashPassword(createUserDto.password);

      const payload = {
        email: createUserDto.email,
        password: hashedPassword,
        name: createUserDto.name,
        lastname: createUserDto.lastname,
        phoneNumber: createUserDto.phoneNumber,
        emailConfirmed: false,
        roleId: 1,
      };

      const createdUser = await this.userModel.create(
        payload as CreationAttributes<User>,
      );

        const emailToken = this.generateEmailToken(createdUser.id);
              this.sendEmailToken(createUserDto.email, (await emailToken).token);

      return {
        id: createdUser.id,
        email: createUserDto.email,
        name: createUserDto.name,
      };
    } catch (error) {
      if (error instanceof ConflictException) throw error;
      throw new InternalServerErrorException('Error creating user');
    }
  }
  private async hashPassword(password: string) {
    return hash(password, 10);
  }

  generateEmailToken(userId: string) {

    const token = randomBytes(32).toString('base64url');

    const payload = {
      token,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), 
      userId,
    };
    const emailToken = this.emailTokenModel.create(payload as CreationAttributes<EmailToken>);
    return emailToken;
  }

  sendEmailToken(email: string, token: string) {
    console.log(`Sending email to ${email} with token: ${token}`);
  }

  async verifyEmailToken(token: string) {
    const emailToken = await this.emailTokenModel.findOne({ where: { token:token } });

    if(!emailToken) throw new NotFoundException('Invalid token');

    if(emailToken.expiresAt < new Date()) {
      throw new NotFoundException('Token expired');
    }

    return emailToken;
  }
}
