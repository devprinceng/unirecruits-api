import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { User } from '../components/user/entities/user.entity';
import { LoginDto } from 'src/auth/dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() userData: Partial<User>) {
    return this.authService.register(userData);
  }

  @Post('login')
  async login(@Body() userData: LoginDto) {
    await this.authService.validateUser(userData);
    return this.authService.login(userData);
  }
}
