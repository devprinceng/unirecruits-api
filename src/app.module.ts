import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { AppController } from './app.controller';
import { PromotionModule } from './components/promotion/promotion.module';
import { RecruitmentsModule } from './components/recruitments/recruitments.module';

@Module({
  imports: [PromotionModule, RecruitmentsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
