import { Module } from '@nestjs/common';
import { RecruitmentsService } from './recruitments.service';
import { RecruitmentsController } from './recruitments.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Recruitment } from './entities/recruitment.entity';
import { AdminRecruitmentsController } from './admin-recruitments.controller';
import { Application } from '../recruitment-application/entities/recruitment-application.entity';
import { RecruitmentApplicationService } from '../recruitment-application/recruitment-application.service';
import { Promotion } from '../promotion/entities/promotion.entity';
import { User } from '../user/entities/user.entity';

@Module({
  imports: [
    SequelizeModule.forFeature([Recruitment, Application, Promotion, User]),
  ],
  controllers: [RecruitmentsController, AdminRecruitmentsController],
  providers: [RecruitmentsService, RecruitmentApplicationService],
  exports: [RecruitmentsService],
})
export class RecruitmentsModule {}
