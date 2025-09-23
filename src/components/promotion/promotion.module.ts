import { Module } from '@nestjs/common';
import { PromotionService } from './promotion.service';
import { PromotionController } from './promotion.controller';
import { AdminPromotionController } from './admin-promotion.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Promotion } from './entities/promotion.entity';

@Module({
  imports: [SequelizeModule.forFeature([Promotion])],
  controllers: [PromotionController, AdminPromotionController],
  providers: [PromotionService],
  exports: [PromotionService],
})
export class PromotionModule {}
