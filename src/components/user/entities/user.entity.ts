import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Promotion } from 'src/components/promotion/entities/promotion.entity';

@Table({ tableName: 'users' })
export class User extends Model<User> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id: string;

  @Column({ type: DataType.STRING, allowNull: false })
  firstName: string;

  @Column({ type: DataType.STRING, allowNull: false })
  lastName: string;

  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  email: string;

  @Column({ type: DataType.STRING })
  phone: string;

  @Column({ type: DataType.STRING })
  department: string;

  @Column({ type: DataType.STRING })
  designation: string;

  @Column({ type: DataType.ENUM('admin', 'staff'), allowNull: false })
  role: 'admin' | 'staff';

  @Column({ type: DataType.DATE })
  dateOfEmployment: Date;

  @Column({ type: DataType.STRING })
  promotionStatus: string;

  @Column({ type: DataType.STRING })
  currentLevel: string;

  @Column({ type: DataType.STRING })
  password: string;

  @Column({ type: DataType.STRING })
  resumeUrl: string;

  @HasMany(() => Promotion)
  promotions: Promotion[];
}
