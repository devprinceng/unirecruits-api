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
  UseGuards,
  Request,
} from '@nestjs/common';
import { RecruitmentApplicationService } from './recruitment-application.service';
import { CreateApplicationDto } from './dto/create-recruitment-application.dto';
import { UpdateApplicationDto } from './dto/update-recruitment-application.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname } from 'path';
import { diskStorage } from 'multer';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';

@Controller('applications')
export class RecruitmentApplicationController {
  constructor(
    private readonly applicationService: RecruitmentApplicationService,
  ) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('resume', {
      storage: diskStorage({
        destination: './uploads/applicants-resume',
        filename: (req, file, callback) => {
          // keep original extension
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          callback(null, uniqueSuffix + extname(file.originalname));
        },
      }),
    }),
  )
  async create(
    @Body() dto: CreateApplicationDto,
    @UploadedFile() resume?: Express.Multer.File,
  ) {
    const resumePath = resume?.path as string;
    return await this.applicationService.create(dto, resumePath);
  }

  @Get()
  async findAll() {
    return await this.applicationService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get('user/my-applications')
  async findUserApplications(@Request() req: any) {
    const userEmail = req.user.email;
    return await this.applicationService.findByUserEmail(userEmail);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.applicationService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateApplicationDto) {
    return await this.applicationService.update(id, dto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.applicationService.remove(id);
  }
}
