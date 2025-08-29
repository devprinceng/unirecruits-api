import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { RecruitmentApplicationService } from './recruitment-application.service';
import { CreateRecruitmentApplicationDto } from './dto/create-recruitment-application.dto';
import { UpdateRecruitmentApplicationDto } from './dto/update-recruitment-application.dto';

@Controller('Application')
export class RecruitmentApplicationController {
  constructor(
    private readonly recruitmentApplicationService: RecruitmentApplicationService,
  ) {}

  @Post()
  create(
    @Body() createRecruitmentApplicationDto: CreateRecruitmentApplicationDto,
  ) {
    return this.recruitmentApplicationService.create(
      createRecruitmentApplicationDto,
    );
  }

  @Get()
  findAll() {
    return this.recruitmentApplicationService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.recruitmentApplicationService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateRecruitmentApplicationDto: UpdateRecruitmentApplicationDto,
  ) {
    return this.recruitmentApplicationService.update(
      +id,
      updateRecruitmentApplicationDto,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.recruitmentApplicationService.remove(+id);
  }
}
