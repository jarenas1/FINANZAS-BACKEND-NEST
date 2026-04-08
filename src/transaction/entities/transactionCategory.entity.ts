import {
  AutoIncrement,
  Column,
  DataType,
  Model,
  PrimaryKey,
  Table,
  Unique,
} from 'sequelize-typescript';

@Table({
  tableName: 'transaction_categories',
  timestamps: true,
  underscored: true,
})
export class TransactionCategory extends Model<TransactionCategory> {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Unique
  @Column(DataType.STRING)
  declare name: string;
}
