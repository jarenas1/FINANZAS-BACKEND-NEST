import { InferAttributes, InferCreationAttributes } from 'sequelize';
import {
  AllowNull,
  BelongsTo,
  Column,
  DataType,
  PrimaryKey,
  Model,
  Table,
  Unique,
  ForeignKey,
} from 'sequelize-typescript';
import { User } from 'src/user/entities/user.entity';

@Table({
  tableName: 'email_tokens',
  timestamps: true,
  underscored: true,
})
export class EmailToken extends  Model<InferAttributes<EmailToken>, InferCreationAttributes<EmailToken>> {
  @PrimaryKey
  @Unique
  @Column(DataType.UUID)
  declare id: string;

  @AllowNull(false)
  @Column(DataType.STRING)
  declare token: string;

  @AllowNull(false)
  @Column({ type: DataType.DATE, field: 'expires_at' })
  declare expiresAt: Date;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column({ type: DataType.UUID, field: 'user_id' })
  declare userId: string;

  @BelongsTo(() => User)
  declare user: User;
}
