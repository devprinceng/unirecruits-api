import { PartialType } from '@nestjs/mapped-types';
import { CreateApplicationDto } from './create-recruitment-application.dto';

export class UpdateApplicationDto extends PartialType(CreateApplicationDto) {}
