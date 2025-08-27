import { Module } from '@nestjs/common';
import { RecruitmentsService } from './recruitments.service';
import { RecruitmentsController } from './recruitments.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Recruitment } from './entities/recruitment.entity';
import { AdminRecruitmentsController } from './admin-recruitments.controller';

@Module({
  imports: [SequelizeModule.forFeature([Recruitment])],
  controllers: [RecruitmentsController, AdminRecruitmentsController],
  providers: [RecruitmentsService],
  exports: [RecruitmentsService],
})
export class RecruitmentsModule {}
