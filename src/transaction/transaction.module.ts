import { Module } from '@nestjs/common';
import { TransactionService } from './transaction.service';
import { TransactionController } from './transaction.controller';

import { Account } from 'src/account/entities/account.entity';
import { User } from 'src/user/entities/user.entity';
import { TransactionCategory } from './entities/transactionCategory.entity';
import { SequelizeModule } from '@nestjs/sequelize';
import { Transaction } from './entities/transaction.entity';

@Module({
  imports: [
    SequelizeModule.forFeature([
      Transaction,
      Account,
      User,
      TransactionCategory,
    ]),
  ],
  controllers: [TransactionController],
  providers: [TransactionService],
})
export class TransactionModule {}
