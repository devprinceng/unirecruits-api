import { Injectable } from '@nestjs/common';
import { CreateRecruitmentApplicationDto } from './dto/create-recruitment-application.dto';
import { UpdateRecruitmentApplicationDto } from './dto/update-recruitment-application.dto';

@Injectable()
export class RecruitmentApplicationService {
  create(createRecruitmentApplicationDto: CreateRecruitmentApplicationDto) {
    return 'This action adds a new recruitmentApplication';
  }

  findAll() {
    return `This action returns all recruitmentApplication`;
  }

  findOne(id: number) {
    return `This action returns a #${id} recruitmentApplication`;
  }

  update(
    id: number,
    updateRecruitmentApplicationDto: UpdateRecruitmentApplicationDto,
  ) {
    return `This action updates a #${id} recruitmentApplication`;
  }

  remove(id: number) {
    return `This action removes a #${id} recruitmentApplication`;
  }
}
