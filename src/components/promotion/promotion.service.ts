import { Injectable } from '@nestjs/common';
import { CreatePromotionDto } from './dto/create-promotion.dto';
import { UpdatePromotionDto } from './dto/update-promotion.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Promotion } from './entities/promotion.entity';
import { ApiResponse } from 'src/common/interfaces/api-response';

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

  async findAll(): Promise<ApiResponse<Promotion[]>> {
    const promotions = await this.promotionModel.findAll();
    return {
      success: true,
      message: 'All promotions retrieved successfully',
      data: promotions,
    };
  }

  async findOne(id: string): Promise<ApiResponse<Promotion | null>> {
    const promotion = await this.promotionModel.findByPk(id);
    if (!promotion) {
      return {
        success: false,
        message: `Promotion not found`,
        data: null,
      };
    }
    return {
      success: true,
      message: `Promotion retrieved successfully`,
      data: promotion,
    };
  }

  async update(
    id: string,
    updatePromotionDto: UpdatePromotionDto,
  ): Promise<ApiResponse<Promotion | null>> {
    const promotion = await this.promotionModel.findByPk(id);
    if (!promotion) {
      return {
        success: false,
        message: `Promotion not found`,
        data: null,
      };
    }
    await promotion.update(updatePromotionDto as any);
    return {
      success: true,
      message: `Promotion updated successfully`,
      data: promotion,
    };
  }

  async remove(id: string): Promise<ApiResponse<null>> {
    const promotion = await this.promotionModel.findByPk(id);
    if (!promotion) {
      return {
        success: false,
        message: `Promotion not found`,
        data: null,
      };
    }
    await promotion.destroy();
    return {
      success: true,
      message: `Promotion removed successfully`,
      data: null,
    };
  }

  async findByStaffId(staffId: string): Promise<ApiResponse<Promotion[]>> {
    const promotions = await this.promotionModel.findAll({
      where: { staffId }, // assumes Promotion has staffId column
    });

    if (!promotions || promotions.length === 0) {
      return {
        success: false,
        message: `No promotions found for staff with id ${staffId}`,
        data: [],
      };
    }

    return {
      success: true,
      message: `Promotions retrieved successfully`,
      data: promotions,
    };
  }
}
