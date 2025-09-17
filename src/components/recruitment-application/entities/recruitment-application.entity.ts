import {
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { Recruitment } from 'src/components/recruitments/entities/recruitment.entity';

@Table({ tableName: 'applications' })
export class Application extends Model<Application> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => Recruitment)
  @Column(DataType.UUID)
  recruitmentId: string;

  @BelongsTo(() => Recruitment)
  recruitment: Recruitment;

  @Column(DataType.STRING)
  applicantName: string;

  @Column(DataType.STRING)
  email: string;

  @Column(DataType.TEXT)
  resumeUrl: string;

  @Column(DataType.TEXT)
  coverLetter?: string;

  @Column({
    type: DataType.ENUM('submitted', 'reviewed', 'shortlisted', 'rejected'),
    defaultValue: 'submitted',
  })
  status: string;
}
