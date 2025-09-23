import {
  Controller,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';
import { RecruitmentApplicationService } from './recruitment-application.service';
import { UpdateApplicationDto } from './dto/update-recruitment-application.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { RolesGuard } from '../../auth/roles.guard';
import { Roles } from '../../auth/roles.decorator';

@Controller('admin/applications')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class AdminApplicationController {
  constructor(private readonly applicationService: RecruitmentApplicationService) {}

  @Get()
  async findAll() {
    return this.applicationService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.applicationService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateApplicationDto: UpdateApplicationDto) {
    return this.applicationService.update(id, updateApplicationDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.applicationService.remove(id);
  }
}