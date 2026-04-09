import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AllowNull,
  Unique,
  Default,
  ForeignKey,
  BelongsTo,
  HasMany,
} from 'sequelize-typescript';
import { Role } from './role.entity';
import { Account } from 'src/account/entities/account.entity';
import { EmailToken } from 'src/auth/entities/emailToken.entity';
import { PasswordToken } from 'src/auth/entities/passwordToken.entity';
import { Transaction } from 'src/transaction/entities/transaction.entity';
import { InferAttributes, InferCreationAttributes } from 'sequelize';

@Table({
  tableName: 'users',
  timestamps: true,
  underscored: true,
})
export class User extends Model<InferAttributes<User>, InferCreationAttributes<User>> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @AllowNull(false)
  @Unique
  @Column(DataType.STRING)
  email: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  password: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  name: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  lastname: string;

  @AllowNull(true)
  @Column(DataType.STRING)
  phoneNumber: string;

  @Default(false)
  @Column(DataType.BOOLEAN)
  emailConfirmed: boolean;

  @ForeignKey(() => Role)
  @Column({ type: DataType.INTEGER, field: 'role_id' })
  declare roleId: number;

  @BelongsTo(() => Role)
  declare role: Role;

  @HasMany(() => Account)
  declare accounts: Account[];

  @HasMany(() => Transaction)
  declare transactions: Transaction[];

  @HasMany(() => EmailToken)
  declare emailTokens: EmailToken[];

  @HasMany(() => PasswordToken)
  declare passwordTokens: PasswordToken[];
}
