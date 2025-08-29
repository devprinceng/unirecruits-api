import { PartialType } from '@nestjs/mapped-types';
import { CreateRecruitmentApplicationDto } from './create-recruitment-application.dto';

export class UpdateRecruitmentApplicationDto extends PartialType(
  CreateRecruitmentApplicationDto,
) {}
