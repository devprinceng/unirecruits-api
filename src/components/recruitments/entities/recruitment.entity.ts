import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
} from 'sequelize-typescript';
import { User } from '../../user/entities/user.entity';

@Table({ tableName: 'promotions' })
export class Promotion extends Model<Promotion> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.UUID })
  staffId: string;

  @Column({ type: DataType.STRING })
  staffName: string;

  @Column({ type: DataType.STRING })
  currentPosition: string;

  @Column({ type: DataType.STRING })
  newPosition: string;

  @Column({ type: DataType.DATE })
  requestDate: Date;

  @Column({
    type: DataType.ENUM('pending', 'approved', 'rejected'),
    defaultValue: 'pending',
  })
  status: 'pending' | 'approved' | 'rejected';
}
import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({ tableName: 'recruitments' })
export class Recruitment extends Model<Recruitment> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id: string;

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
