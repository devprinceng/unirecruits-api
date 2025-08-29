import { UserResponseDto } from '../../components/user/dto/user-response.dto';

export class LoginResponseDto {
  message: string;
  code: number;
  data?: { token: string; user?: Partial<UserResponseDto> };
}
