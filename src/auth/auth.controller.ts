import {
  Controller,
  Post,
  Body,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from 'src/auth/dto/login.dto';
import { UserService } from 'src/components/user/user.service';
import { CreateUserDto } from 'src/components/user/dto/create-user.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private userService: UserService,
  ) {}

  @Post('register')
  @UseInterceptors(
    FileInterceptor('resume', {
      storage: diskStorage({
        destination: './uploads/staff-resume',
        filename: (req, file, callback) => {
          // keep original extension
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          callback(null, uniqueSuffix + extname(file.originalname));
        },
      }),
    }),
  )
  async register(
    @Body() userData: Partial<CreateUserDto>,
    @UploadedFile() resume?: Express.Multer.File,
  ) {
    const filename = resume?.filename as string;
    return this.userService.createUser(userData, filename);
  }

  @Post('login')
  async login(@Body() userData: LoginDto) {
    await this.authService.validateUser(userData);
    return this.authService.login(userData);
  }
}
