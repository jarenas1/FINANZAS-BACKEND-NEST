import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { AccountModule } from './account/account.module';
import { TransactionModule } from './transaction/transaction.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), //Implementa el dotenv
    SequelizeModule.forRootAsync({ //conexion con la db usando sequalize
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const uri = config.get<string>('DATABASE_URL');
        if (!uri) throw new Error('DATABASE_URL no está definido');
        return {
          uri,
          dialect: 'postgres',
          autoLoadModels: true,
          synchronize: true,
        };
      },
    }), AuthModule, UserModule, AccountModule, TransactionModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}