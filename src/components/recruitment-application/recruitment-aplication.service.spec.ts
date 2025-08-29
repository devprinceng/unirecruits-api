import { Test, TestingModule } from '@nestjs/testing';
import { RecruitmentApplicationService } from './recruitment-application.service';

describe('RecruitmentApplicationService', () => {
  let service: RecruitmentApplicationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RecruitmentApplicationService],
    }).compile();

    service = module.get<RecruitmentApplicationService>(
      RecruitmentApplicationService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
