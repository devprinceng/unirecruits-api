import {
  Table,
  Column,
  Model,
  DataType,
  HasMany,
  PrimaryKey,
  Default,
} from 'sequelize-typescript';
import { Promotion } from 'src/components/promotion/entities/promotion.entity';

@Table({ tableName: 'users', timestamps: true })
export class User extends Model<User> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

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

  @Column({
    type: DataType.ENUM('admin', 'staff', 'user'),
    allowNull: false,
    defaultValue: 'user',
  })
  role: 'admin' | 'staff' | 'user';

  @Column({ type: DataType.DATE })
  dateOfEmployment: Date;

  @Column({ type: DataType.STRING })
  promotionStatus: string;

  @Column({ type: DataType.STRING })
  currentLevel: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  password: string;

  @Column({ type: DataType.STRING })
  resumeUrl: string;

  @HasMany(() => Promotion)
  promotions: Promotion[];
}

export enum Role {
  Admin = 'admin',
  Staff = 'staff',
  User = 'user',
}
