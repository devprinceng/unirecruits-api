import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  HasMany,
} from 'sequelize-typescript';
import { Application } from 'src/components/recruitment-application/entities/recruitment-application.entity';

@Table({ tableName: 'recruitments', timestamps: true })
export class Recruitment extends Model<Recruitment> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare title: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare department: string;

  @Column({ type: DataType.TEXT })
  declare description: string;

  @Column({ type: DataType.JSON })
  declare requirements: string[];

  @Column({ type: DataType.DATE })
  declare closingDate: Date;

  @Column({ type: DataType.ENUM('open', 'closed'), defaultValue: 'open' })
  declare status: 'open' | 'closed';

  @HasMany(() => Application)
  applications: Application[];
}
