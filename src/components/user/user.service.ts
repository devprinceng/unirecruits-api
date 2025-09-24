import {
  Body,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { CreationAttributes } from 'sequelize';
import { UserResponseDto } from './dto/user-response.dto';
import { ApiResponse } from 'src/common/interfaces/api-response';

@Injectable()
export class UserService {
  constructor(@InjectModel(User) private userModel: typeof User) {}

  async createUser(dto: Partial<CreateUserDto>, filename: string) {
    const existingUser = await this.userModel.findOne({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new UnauthorizedException({
        message: 'Email already exists',
        code: 409,
        data: null,
      });
    }

    if (!dto.password || typeof dto.password !== 'string') {
      throw new UnauthorizedException({
        message: 'Password is required and must be a string',
        code: 400,
        data: null,
      });
    }

    const hashedPassword = await bcrypt.hash(dto.password as string, 10);

    const newUser = await this.userModel.create({
      ...dto,
      password: hashedPassword,
      resumeUrl: filename,
      role: dto.role || 'user', // Default to 'user' if no role is provided
    } as any);

    // strip password safely
    const { password, ...safeUser } = newUser.get({ plain: true });

    return {
      success: true,
      message: 'User registered successfully',
      code: 200,
      data: safeUser,
    };
  }

  async findAll(): Promise<ApiResponse<User>> {
    const users: User[] = await this.userModel.findAll({
      attributes: { exclude: ['password'] },
    });
    return {
      message: 'User registered successfully',
      code: 201,
      data: users,
    };
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userModel.findByPk(id);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.userModel.findOne({
      where: { email },
      raw: true,
    });
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);
    return await user.update({ ...updateUserDto });
  }

  async remove(id: string): Promise<void> {
    const user = await this.findOne(id);
    await user.destroy();
  }
}
