import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Application } from './entities/recruitment-application.entity';
import { Recruitment } from '../recruitments/entities/recruitment.entity';
import { RecruitmentApplicationController } from './recruitment-application.controller';
import { RecruitmentApplicationService } from './recruitment-application.service';

@Module({
  imports: [SequelizeModule.forFeature([Application, Recruitment])],
  controllers: [RecruitmentApplicationController],
  providers: [RecruitmentApplicationService],
  exports: [RecruitmentApplicationService],
})
export class RecruitmentApplicationModule {}
