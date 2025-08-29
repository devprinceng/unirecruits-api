import { IsEmail, IsString, IsUUID } from 'class-validator';

export class CreateApplicationDto {
  @IsUUID()
  recruitmentId: string;

  @IsString()
  applicantName: string;

  @IsEmail()
  email: string;

  @IsString()
  resumeUrl: string;
}
