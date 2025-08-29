import { Injectable } from '@nestjs/common';
import { CreatePromotionDto } from './dto/create-promotion.dto';
import { UpdatePromotionDto } from './dto/update-promotion.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Promotion } from './entities/promotion.entity';
import { ApiResponse } from 'src/common/interfaces/api-response';
import { CreationAttributes } from 'sequelize';

@Injectable()
export class PromotionService {
  constructor(
    @InjectModel(Promotion)
    private promotionModel: typeof Promotion,
  ) {}

  async create(
    CreatePromotionDto: CreatePromotionDto,
  ): Promise<ApiResponse<Promotion>> {
    const promotionRequest = await this.promotionModel.create(
      CreatePromotionDto as any,
    );

    return {
      success: true,
      message: 'Promotion request created successfully',
      data: promotionRequest,
    };
  }

  findAll() {
    return `This action returns all promotion`;
  }

  findOne(id: number) {
    return `This action returns a #${id} promotion`;
  }

  update(id: number, updatePromotionDto: UpdatePromotionDto) {
    return `This action updates a #${id} promotion`;
  }

  remove(id: number) {
    return `This action removes a #${id} promotion`;
  }
}
