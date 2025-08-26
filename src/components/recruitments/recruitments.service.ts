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

@Injectable()
export class RecruitmentsService {
  constructor(
    @InjectModel(Recruitment) private recruitmentModel: typeof Recruitment,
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

  // async update(id: string, updateRecruitmentDto: UpdateRecruitmentDto) {
  //   const recruitment = await this.recruitmentModel.findByPk(id);
  //   if (!recruitment) {
  //     throw new NotFoundException({
  //       message: 'Recruitment not found',
  //       code: 404,
  //     });
  //   }

  //   // If closingDate provided as string, convert to Date
  //   const payload: UpdateRecruitmentDto = { ...updateRecruitmentDto };
  //   if (payload.closingDate && typeof payload.closingDate === 'string') {
  //     payload.closingDate = new Date(payload.closingDate);
  //   }

  //   await recruitment.update(payload);

  //   return {
  //     message: 'Recruitment updated successfully',
  //     code: 200,
  //     data: recruitment.get({ plain: true }),
  //   };
  // }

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
}
