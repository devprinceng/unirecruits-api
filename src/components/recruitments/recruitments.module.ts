import { Module } from '@nestjs/common';
import { RecruitmentsService } from './recruitments.service';
import { RecruitmentsController } from './recruitments.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Recruitment } from './entities/recruitment.entity';

@Module({
  imports: [SequelizeModule.forFeature([Recruitment])],
  controllers: [RecruitmentsController],
  providers: [RecruitmentsService],
  exports: [RecruitmentsService],
})
export class RecruitmentsModule {}
