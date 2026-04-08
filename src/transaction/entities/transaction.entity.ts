import {
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { TransactionCategory } from './transactionCategory.entity';

import { Account } from 'src/account/entities/account.entity';
import { User } from 'src/user/entities/user.entity';

@Table({
  tableName: 'transactions',
  timestamps: true,
  underscored: true,
})
export class Transaction extends Model<Transaction> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID })
  declare id: string;

  @Column(DataType.ENUM('income', 'expense'))
  declare type: 'income' | 'expense';

  @Column(DataType.DECIMAL(10, 2))
  declare amount: number;

  @Column(DataType.STRING)
  declare description: string;

  @Column(DataType.DATEONLY)
  declare date: Date;

  @ForeignKey(() => TransactionCategory)
  @Column({ type: DataType.INTEGER, field: 'category_id' })
  declare categoryId: number;

  @BelongsTo(() => TransactionCategory)
  declare category: TransactionCategory;

  @ForeignKey(() => Account)
  @Column({ type: DataType.UUID, field: 'account_id' })
  declare accountId: string;

  @BelongsTo(() => Account)
  declare account: Account;

  @ForeignKey(() => User)
  @Column({ type: DataType.UUID, field: 'user_id' })
  declare userId: string;

  @BelongsTo(() => User)
  declare user: User;
}
