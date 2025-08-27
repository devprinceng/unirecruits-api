import {
  Controller,
  Post,
  Body,
  Req,
  Patch,
  Param,
  Delete,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { RecruitmentsService } from './recruitments.service';
import { CreateRecruitmentDto } from './dto/create-recruitment.dto';
import { Roles } from 'src/auth/roles.decorator';
import { UpdateRecruitmentDto } from './dto/update-recruitment.dto';
import { RolesGuard } from 'src/auth/roles.guard';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { UniversalBodyInterceptor } from 'src/common/interceptors/universal-body.interceptor';

@Controller('admin/recruitments')
@UseGuards(JwtAuthGuard, RolesGuard)
@UseInterceptors(new UniversalBodyInterceptor('recruitments'))
@Roles('admin')
export class AdminRecruitmentsController {
  constructor(private readonly recruitmentsService: RecruitmentsService) {}

  @Post('')
  create(@Body() createRecruitmentDto: CreateRecruitmentDto, @Req() req) {
    console.log(createRecruitmentDto);

    return this.recruitmentsService.create(createRecruitmentDto);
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
