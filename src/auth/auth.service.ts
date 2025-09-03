import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserService } from '../components/user/user.service';
import { LoginDto } from 'src/auth/dto/login.dto';
import { UserResponseDto } from 'src/components/user/dto/user-response.dto';
import { LoginResponseDto } from './dto/login-response.dto';

@Injectable()
export class AuthService {
  constructor(
    private UserService: UserService,
    private jwtService: JwtService,
  ) {}

  async validateUser(loginDto: LoginDto) {
    const user = await this.UserService.findByEmail(loginDto.email);
    if (!user) throw new UnauthorizedException('Invalid email or password');

    const isPasswordValid = await bcrypt.compare(
      loginDto.password,
      user.password,
    );
    return isPasswordValid ? user : null;
  }

  async login(userData: LoginDto): Promise<LoginResponseDto> {
    const user = await this.validateUser(userData);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const payload = { email: user.email, sub: user.id, role: user.role };
    const access_token = this.jwtService.sign(payload);

    const userResponse: Partial<UserResponseDto> = {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      resumeUrl: user.resumeUrl,
      role: user.role,
      designation: `${user.designation} / ${user.currentLevel}`,
    };

    return {
      code: 200,
      message: 'Login Successful',
      data: {
        token: access_token,
        user: userResponse,
      },
    };
  }

  //   async register(userData: Partial<CreateUserDto>) {
  //     return this.UserService.createUser(userData);
  //   }
}
