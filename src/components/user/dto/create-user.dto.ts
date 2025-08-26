import {
  IsString,
  IsEmail,
  IsEnum,
  IsOptional,
  IsDateString,
} from 'class-validator';

export class CreateUserDto {
  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  department?: string;

  @IsOptional()
  @IsString()
  designation?: string;

  @IsEnum(['admin', 'staff'])
  role: 'admin' | 'staff';

  @IsOptional()
  @IsDateString()
  dateOfEmployment?: Date;

  @IsOptional()
  @IsString()
  promotionStatus?: string;

  @IsOptional()
  @IsString()
  currentLevel?: string;

  @IsString()
  password: string;

  @IsOptional()
  @IsString()
  resumeUrl?: string;
}
