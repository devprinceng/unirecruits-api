import { UserResponseDto } from '../../components/user/dto/user-response.dto';

export class LoginResponseDto {
  access_token: string;
  user: Partial<UserResponseDto>;
}
