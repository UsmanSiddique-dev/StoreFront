import { Body, Controller, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { AuthResponseDto } from './dto/auth-response.dto';
import { RefreshTokenGuard } from './guards/refresh-token.guard';
import { GetUser } from '../../decorators/get-user.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Register api
  async register(@Body() registerDto:RegisterDto) : Promise<AuthResponseDto>{
    return this.authService.register(registerDto)
  }

  // refresh access Token
  @UseGuards(RefreshTokenGuard)
  async refreshToken(@GetUser('id') userId:string) : Promise<AuthResponseDto>{
         return await this.authService.refreshTokens(userId)
  }
}
