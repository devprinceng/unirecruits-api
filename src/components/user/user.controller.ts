import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { RolesGuard } from '../../auth/roles.guard';
import { Roles } from '../../auth/roles.decorator';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('/staffs')
export class UserController {
  constructor(private readonly UserService: UserService) {}

  @UseGuards(JwtAuthGuard)
  @Roles('admin')
  @Post()
  @UseInterceptors(
    FileInterceptor('resume', {
      dest: './uploads/staff-resume',
    }),
  )
  async create(
    @Body() createUserDto: CreateUserDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.UserService.createUser(createUserDto, file?.filename as string);
  }

  // Protected: only admin can fetch all users
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Get()
  async findAll() {
    return this.UserService.findAll();
  }

  // Staff & Admin can fetch their profile by id
  @UseGuards(JwtAuthGuard)
  @Get('/:id')
  async findOne(@Param('id') id: string) {
    return this.UserService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Put('/:id')
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.UserService.update(id, updateUserDto);
  }

  // Admin only
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Delete('/staffs/:id')
  async remove(@Param('id') id: string) {
    return this.UserService.remove(id);
  }
}
