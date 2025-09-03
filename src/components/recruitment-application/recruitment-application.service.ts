import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Application } from './entities/recruitment-application.entity';
import { InjectModel } from '@nestjs/sequelize';
import { CreateApplicationDto } from './dto/create-recruitment-application.dto';
import { UpdateApplicationDto } from './dto/update-recruitment-application.dto';
import { CreationAttributes } from 'sequelize';
import { RecruitmentsService } from '../recruitments/recruitments.service';

@Injectable()
export class RecruitmentApplicationService {
  constructor(
    @InjectModel(Application)
    private readonly applicationModel: typeof Application,
    private readonly eventEmitter: EventEmitter2,
    private readonly recruitmentService: RecruitmentsService,
  ) {}

  async create(createApplicationDto: CreateApplicationDto, filename: string) {
    //check if user already applied
    const existingApplicant = await this.applicationModel.findOne({
      where: {
        email: createApplicationDto.email,
        recruitmentId: createApplicationDto.recruitmentId,
      },
    });

    if (existingApplicant) {
      throw new UnauthorizedException({
        message: 'Email already exists',
        code: 409,
        data: null,
      });
    }
    // get the job posting:
    let recruitmentData = await this.recruitmentService.findOne(
      createApplicationDto.recruitmentId,
    );

    const { data } = recruitmentData;
    const jobTitle = data.title;

    const newApplicant = await this.applicationModel.create({
      ...createApplicationDto,
      resumeUrl: filename,
    } as CreationAttributes<Application>);

    this.eventEmitter.emit('application.created', {
      email: createApplicationDto.email,
      name: createApplicationDto.applicantName,
      jobTitle: jobTitle,
    });

    return {
      success: true,
      message: 'Application created successfully',
      data: newApplicant.get({ plain: true }),
    };
  }

  async findAll() {
    // const applications = await this.applicationModel.findAll();
    const applications = await this.applicationModel.findAll({
      include: [{ association: 'recruitment' }], // association alias
      order: [['createdAt', 'DESC']],
    });

    return {
      success: true,
      message: 'Applications fetched successfully',
      data: applications.map((application) => application.get({ plain: true })),
    };
  }

  async findByRecruitmentID(recruitmentID: string) {
    const applications = await this.applicationModel.findAll({
      where: { recruitmentId: recruitmentID },
    });

    if (!applications || applications.length === 0) {
      throw new NotFoundException(`No applications found for this recruitment`);
    }

    return {
      success: true,
      message: 'Applications fetched successfully',
      data: applications.map((app) => app.get({ plain: true })),
    };
  }

  async findOne(id: string) {
    const application = await this.applicationModel.findByPk(id);
    if (!application) {
      throw new NotFoundException(`Application not found`);
    }
    return {
      success: true,
      message: 'Application fetched successfully',
      data: application.get({ plain: true }),
    };
  }

  async update(id: string, updateApplicationDto: UpdateApplicationDto) {
    const [affectedCount, affectedRows] = await this.applicationModel.update(
      updateApplicationDto,
      { where: { id }, returning: true },
    );

    if (affectedCount === 0) {
      throw new NotFoundException(`Application not found`);
    }

    return {
      success: true,
      message: 'Application updated successfully',
      data: affectedRows[0],
    };
  }

  async remove(id: string) {
    const application = await this.applicationModel.findByPk(id);
    if (!application) {
      throw new NotFoundException(`Application not found`);
    }

    await application.destroy();

    return {
      success: true,
      message: 'Application deleted successfully',
      data: application,
    };
  }
}
