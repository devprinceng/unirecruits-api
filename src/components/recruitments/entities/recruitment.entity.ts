import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
} from 'sequelize-typescript';

@Table({ tableName: 'recruitments', timestamps: true })
export class Recruitment extends Model<Recruitment> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column({ type: DataType.STRING, allowNull: false })
  title: string;

  @Column({ type: DataType.STRING, allowNull: false })
  department: string;

  @Column({ type: DataType.TEXT })
  description: string;

  @Column({ type: DataType.JSON })
  requirements: string[];

  @Column({ type: DataType.DATE })
  closingDate: Date;

  @Column({ type: DataType.ENUM('open', 'closed'), defaultValue: 'open' })
  status: 'open' | 'closed';
}
