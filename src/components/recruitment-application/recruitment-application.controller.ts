import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Patch,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { RecruitmentApplicationService } from './recruitment-application.service';
import { CreateApplicationDto } from './dto/create-recruitment-application.dto';
import { UpdateApplicationDto } from './dto/update-recruitment-application.dto';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('applications')
export class RecruitmentApplicationController {
  constructor(
    private readonly applicationService: RecruitmentApplicationService,
  ) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('resumeUrl', {
      dest: './uploads/applicants-resume',
    }),
  )
  async create(
    @Body() dto: CreateApplicationDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const application = await this.applicationService.create(
      dto,
      file?.filename as string,
    );
    return {
      success: true,
      message: 'Application submitted successfully',
      data: application,
    };
  }

  @Get()
  async findAll() {
    const applications = await this.applicationService.findAll();
    return {
      success: true,
      message: 'Applications retrieved successfully',
      data: applications,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const application = await this.applicationService.findOne(id);
    return {
      success: true,
      message: application
        ? 'Application retrieved successfully'
        : 'Application not found',
      data: application,
    };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateApplicationDto) {
    const updated = await this.applicationService.update(id, dto);
    return {
      success: true,
      message: updated
        ? 'Application updated successfully'
        : 'Application not found',
      data: updated,
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const deleted = await this.applicationService.remove(id);
    return {
      success: !!deleted,
      message: deleted
        ? 'Application deleted successfully'
        : 'Application not found',
      data: deleted,
    };
  }
}
