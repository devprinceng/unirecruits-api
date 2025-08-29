import { IsString, IsDateString, IsOptional, IsEnum } from 'class-validator';
import { STATUS } from 'src/enums/status.enum';

export class CreatePromotionDto {
  @IsString()
  staffId: string;

  @IsString()
  staffName: string;

  @IsString()
  currentPosition: string;

  @IsString()
  newPosition: string;

  @IsOptional()
  @IsDateString()
  requestDate?: string;

  @IsOptional()
  @IsEnum(STATUS)
  status?: STATUS;
}

export class UpdatePromotionRequestDto {
  @IsOptional()
  @IsString()
  currentPosition?: string;

  @IsOptional()
  @IsString()
  newPosition?: string;

  @IsOptional()
  @IsString()
  status?: 'pending' | 'approved' | 'rejected';
}
