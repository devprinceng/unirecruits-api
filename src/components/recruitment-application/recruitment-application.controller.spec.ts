import { Test, TestingModule } from '@nestjs/testing';
import { RecruitmentApplicationController } from './recruitment-application.controller';
import { RecruitmentApplicationService } from './recruitment-application.service';

describe('RecruitmentApplicationController', () => {
  let controller: RecruitmentApplicationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RecruitmentApplicationController],
      providers: [RecruitmentApplicationService],
    }).compile();

    controller = module.get<RecruitmentApplicationController>(
      RecruitmentApplicationController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
