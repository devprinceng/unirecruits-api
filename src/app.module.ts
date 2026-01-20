import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { AppController } from './app.controller';
import { AuthController } from './auth/auth.controller';
import { AuthModule } from './auth/auth.module';
import { User } from './components/user/entities/user.entity';
import { SequelizeModule } from '@nestjs/sequelize';
import { UserModule } from './components/user/user.module';
import { Promotion } from './components/promotion/entities/promotion.entity';
import { Recruitment } from './components/recruitments/entities/recruitment.entity';
import { RecruitmentsModule } from './components/recruitments/recruitments.module';
import { PromotionModule } from './components/promotion/promotion.module';
import { Application } from './components/recruitment-application/entities/recruitment-application.entity';
import { RecruitmentApplicationModule } from './components/recruitment-application/recruitment-application.module';
import { EventsModule } from './shared/events/events.module';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';

@Module({
  imports: [
    ConfigModule.forRoot(),
    EventEmitterModule.forRoot(),
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      models: [User, Promotion, Recruitment, Application],
      autoLoadModels: true,
      synchronize: true,
    }),
    EventsModule,
    UserModule,
    PromotionModule,
    RecruitmentApplicationModule,
    AuthModule,
    RecruitmentsModule,
    EventsModule,
  ],
  controllers: [AppController, AuthController],
  providers: [AppService],
})
export class AppModule {}
