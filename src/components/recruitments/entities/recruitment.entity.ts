import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({ tableName: 'recruitments' })
export class Recruitment extends Model<Recruitment> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  declare id: string;

  @Column({ type: DataType.STRING, allowNull: false })
  title: string;

  @Column({ type: DataType.STRING, allowNull: false })
  department: string;

  @Column({ type: DataType.TEXT })
  description: string;

  @Column({ type: DataType.ARRAY(DataType.STRING) })
  requirements: string[];

  @Column({ type: DataType.DATE })
  closingDate: Date;

  @Column({ type: DataType.ENUM('open', 'closed'), defaultValue: 'open' })
  status: 'open' | 'closed';
}
