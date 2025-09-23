import {
  Controller,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  UseInterceptors,
  Get,
} from '@nestjs/common';
import { RecruitmentsService } from './recruitments.service';
import { CreateRecruitmentDto } from './dto/create-recruitment.dto';
import { Roles } from 'src/auth/roles.decorator';
import { UpdateRecruitmentDto } from './dto/update-recruitment.dto';
import { RolesGuard } from 'src/auth/roles.guard';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { UniversalBodyInterceptor } from 'src/common/interceptors/universal-body.interceptor';
import { RecruitmentApplicationService } from '../recruitment-application/recruitment-application.service';

@Controller('admin/recruitments')
@UseGuards(JwtAuthGuard, RolesGuard)
@UseInterceptors(new UniversalBodyInterceptor())
@Roles('admin')
export class AdminRecruitmentsController {
  constructor(
    private readonly recruitmentsService: RecruitmentsService,
    private readonly applicationService: RecruitmentApplicationService,
  ) {}

  @Post('')
  create(@Body() createRecruitmentDto: CreateRecruitmentDto) {
    return this.recruitmentsService.create(createRecruitmentDto);
  }

  @Get()
  findAll() {
    return this.recruitmentsService.findAll();
  }

  @Get('/:recruitmentId/applications')
  getApplications(@Param('recruitmentId') recruitmentID: string) {
    return this.applicationService.findByRecruitmentID(recruitmentID);
  }

  @Get('/stats')
  getStats() {
    return this.recruitmentsService.getStats();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.recruitmentsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateRecruitmentDto: UpdateRecruitmentDto,
  ) {
    return this.recruitmentsService.update(id, updateRecruitmentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.recruitmentsService.remove(id);
  }
}
