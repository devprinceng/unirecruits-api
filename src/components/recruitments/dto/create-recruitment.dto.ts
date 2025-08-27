import { Transform } from 'class-transformer';
import { IsString, IsArray, IsDateString, IsOptional } from 'class-validator';

export class CreateRecruitmentDto {
  @IsString()
  title: string;

  @IsString()
  department: string;

  @IsString()
  description: string;

  @IsArray()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.split(',') : value,
  )
  requirements: string[];

  @IsDateString()
  closingDate: string;

  @IsOptional()
  @IsString()
  status?: 'open' | 'closed';
}

export class UpdateRecruitmentDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  department?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsArray()
  requirements?: string[];

  @IsOptional()
  @IsDateString()
  closingDate?: string;

  @IsOptional()
  @IsString()
  status?: 'open' | 'closed';
}
