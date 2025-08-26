import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { User } from '../../user/entities/user.entity';

@Table({ tableName: 'promotions' })
export class Promotion extends Model<Promotion> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  declare id: string;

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

  @BelongsTo(() => User)
  user: User;
}
