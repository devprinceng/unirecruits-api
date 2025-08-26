import { UserResponseDto } from '../../components/user/dto/user-response.dto';

export class LoginResponseDto {
  token?: string;
  user?: Partial<UserResponseDto>;
  message: string;
  code: number;
}
