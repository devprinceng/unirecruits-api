import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Recruitment } from './entities/recruitment.entity';
import { CreateRecruitmentDto } from './dto/create-recruitment.dto';
import { UpdateRecruitmentDto } from './dto/update-recruitment.dto';
import { CreationAttributes } from 'sequelize';
import { User } from '../user/entities/user.entity';
import { Promotion } from '../promotion/entities/promotion.entity';
import { Application } from '../recruitment-application/entities/recruitment-application.entity';

@Injectable()
export class RecruitmentsService {
  constructor(
    @InjectModel(Recruitment) private recruitmentModel: typeof Recruitment,
    @InjectModel(User) private userModel: typeof User,
    @InjectModel(Promotion) private promotionModel: typeof Promotion,
    @InjectModel(Application) private applicationModel: typeof Application,
  ) {}

  async create(createRecruitmentDto: CreateRecruitmentDto) {
    try {
      const recruitmentData: Partial<Recruitment> = {
        title: createRecruitmentDto.title,
        department: createRecruitmentDto.department,
        description: createRecruitmentDto.description,
        requirements: createRecruitmentDto.requirements,
        // DTO gives closingDate as string, convert to Date for the model
        closingDate: new Date(createRecruitmentDto.closingDate),
        status: createRecruitmentDto.status ?? 'open',
      };

      const recruitment = await this.recruitmentModel.create(
        recruitmentData as CreationAttributes<Recruitment>,
      );

      return {
        message: 'Recruitment created successfully',
        code: 201,
        data: recruitment.get ? recruitment.get({ plain: true }) : recruitment,
      };
    } catch (error) {
      throw new BadRequestException({
        message: 'Failed to create recruitment',
        code: 400,
        error: (error as any)?.message ?? String(error),
      });
    }
  }

  async findAll() {
    const list = await this.recruitmentModel.findAll();
    return {
      message: 'Recruitments fetched successfully',
      code: 200,
      data: list.map((r) => (r.get ? r.get({ plain: true }) : r)),
    };
  }

  async findOne(id: string) {
    const recruitment = await this.recruitmentModel.findByPk(id);
    if (!recruitment) {
      throw new NotFoundException({
        message: 'Recruitment not found',
        code: 404,
      });
    }
    return {
      message: 'Recruitment fetched successfully',
      code: 200,
      data: recruitment.get({ plain: true }),
    };
  }

  async update(id: string, updateRecruitmentDto: UpdateRecruitmentDto) {
    const recruitment = await this.recruitmentModel.findByPk(id);
    if (!recruitment) {
      throw new NotFoundException({
        message: 'Recruitment not found',
        code: 404,
      });
    }

    // Convert closingDate if provided
    const payload = { ...updateRecruitmentDto } as any;
    if (payload.closingDate && typeof payload.closingDate === 'string') {
      const date = new Date(payload.closingDate);
      if (isNaN(date.getTime())) {
        throw new BadRequestException({
          message: 'Invalid closingDate format',
          code: 400,
        });
      }
      payload.closingDate = date;
    }

    await recruitment.update(payload);

    return {
      message: 'Recruitment updated successfully',
      code: 200,
      data: recruitment.get({ plain: true }),
    };
  }

  async remove(id: string) {
    const recruitment = await this.recruitmentModel.findByPk(id);
    if (!recruitment) {
      throw new NotFoundException({
        message: 'Recruitment not found',
        code: 404,
      });
    }

    await recruitment.destroy();

    return {
      message: 'Recruitment deleted successfully',
      code: 200,
      data: null,
    };
  }

  async getStats() {
    try {
      // Get count of all staff users (role = 'staff')
      const staffCount = await this.userModel.count({
        where: { role: 'staff' },
      });

      // Get count of all promotions
      const promotionCount = await this.promotionModel.count();

      // Get count of all recruitments
      const recruitmentCount = await this.recruitmentModel.count();

      // Get count of all applications
      const applicationCount = await this.applicationModel.count();

      return {
        message: 'Statistics retrieved successfully',
        code: 200,
        data: {
          staffs: staffCount,
          promotions: promotionCount,
          recruitments: recruitmentCount,
          applications: applicationCount,
        },
      };
    } catch (error) {
      throw new BadRequestException({
        message: 'Failed to retrieve statistics',
        code: 400,
        error: (error as any)?.message ?? String(error),
      });
    }
  }
}
