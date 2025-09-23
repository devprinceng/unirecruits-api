import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Application } from './entities/recruitment-application.entity';
import { Recruitment } from '../recruitments/entities/recruitment.entity';
import { RecruitmentApplicationController } from './recruitment-application.controller';
import { AdminApplicationController } from './admin-application.controller';
import { RecruitmentApplicationService } from './recruitment-application.service';
import { RecruitmentsService } from '../recruitments/recruitments.service';
import { User } from '../user/entities/user.entity';
import { Promotion } from '../promotion/entities/promotion.entity';

@Module({
  imports: [SequelizeModule.forFeature([Application, Recruitment, User, Promotion])],
  controllers: [RecruitmentApplicationController, AdminApplicationController],
  providers: [RecruitmentApplicationService, RecruitmentsService],
  exports: [RecruitmentApplicationService],
})
export class RecruitmentApplicationModule {}
