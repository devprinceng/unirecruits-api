import { Module } from '@nestjs/common';
import { RecruitmentsService } from './recruitments.service';
import { RecruitmentsController } from './recruitments.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Recruitment } from './entities/recruitment.entity';
import { AdminRecruitmentsController } from './admin-recruitments.controller';
import { Application } from '../recruitment-application/entities/recruitment-application.entity';
import { RecruitmentApplicationService } from '../recruitment-application/recruitment-application.service';

@Module({
  imports: [SequelizeModule.forFeature([Recruitment, Application])],
  controllers: [RecruitmentsController, AdminRecruitmentsController],
  providers: [RecruitmentsService, RecruitmentApplicationService],
  exports: [RecruitmentsService],
})
export class RecruitmentsModule {}
