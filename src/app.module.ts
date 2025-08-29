import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { AppController } from './app.controller';
// import { PromotionModule } from './components/promotion/promotion.module';
// import { RecruitmentsModule } from './components/recruitments/recruitments.module';
import { AuthController } from './auth/auth.controller';
import { AuthModule } from './auth/auth.module';
import { User } from './components/user/entities/user.entity';
import { SequelizeModule } from '@nestjs/sequelize';
import { UserModule } from './components/user/user.module';
import { Promotion } from './components/promotion/entities/promotion.entity';
import { Recruitment } from './components/recruitments/entities/recruitment.entity';
import { RecruitmentsModule } from './components/recruitments/recruitments.module';
import { PromotionModule } from './components/promotion/promotion.module';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'unirecruits_db',
      models: [User, Promotion, Recruitment],
      autoLoadModels: true,
      synchronize: true,
    }),
    UserModule,
    PromotionModule,
    // RecruitmentsModule,
    AuthModule,
    RecruitmentsModule,
  ],
  controllers: [AppController, AuthController],
  providers: [AppService],
})
export class AppModule {}
