import { IsString, IsDateString, IsOptional } from 'class-validator';

export class CreatePromotionDto {
  @IsString()
  staffId: string;

  @IsString()
  staffName: string;

  @IsString()
  currentPosition: string;

  @IsString()
  newPosition: string;

  @IsDateString()
  requestDate: string;

  @IsOptional()
  @IsString()
  status?: 'pending' | 'approved' | 'rejected';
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
