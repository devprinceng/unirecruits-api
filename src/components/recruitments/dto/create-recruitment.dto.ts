import { IsString, IsArray, IsDateString, IsOptional } from 'class-validator';

export class CreateRecruitmentDto {
  @IsString()
  title: string;

  @IsString()
  department: string;

  @IsString()
  description: string;

  @IsArray()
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
