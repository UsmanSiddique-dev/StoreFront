import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { AuthResponseDto } from './dto/auth-response.dto';
import { RefreshTokenGuard } from './guards/refresh-token.guard';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { GetUser } from '../../common/decorators/get-user.decorator';
import { LoginDto } from './dto/login.dto';
import {  ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Register api
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary:"Register a New User",
    
  })
  @ApiResponse({
    status:200,
    description:"User Registered successfully",
    type:AuthResponseDto
  })
  @ApiResponse({
    status:400,
    description:"Bad request. validation failed or user alredy exists"
  })
  @ApiResponse({
    status:500,
    description:"Internal Server Error"
  })
  @ApiResponse({
    status:429,
    description:"Too Many Request Limit Reached"
  })
  async register(@Body() registerDto: RegisterDto): Promise<AuthResponseDto> {
    return this.authService.register(registerDto);
  }

  // refresh access Token
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @UseGuards(RefreshTokenGuard)
  @ApiBearerAuth('JWT-refresh')
  @ApiOperation({
    summary:"generate a new access token"
  })
  @ApiResponse({
    status:200,
    description:"New Access Token Generated Successfully",
    type:AuthResponseDto
  })
  @ApiResponse({
    status:401,
    description:"Unauthorized",
    type:AuthResponseDto
  })
  @ApiResponse({
    status:500,
    description:"Internal Server Error"
  })
  @ApiResponse({
    status:429,
    description:"Too Many Request Limit Reached"
  })
  async refreshToken(@GetUser('id') userId: string): Promise<AuthResponseDto> {
    return await this.authService.refreshTokens(userId);
  }


  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('JWT-auth')
   @ApiOperation({
    summary:"Logouts the User"
  })
  @ApiResponse({
    status:200,
    description:"User successfully logout",
  
  })
  @ApiResponse({
    status:401,
    description:"Unauthorized",
  })
  @ApiResponse({
    status:429,
    description:"Too Many Request Limit Reached"
  })
  async logout(@GetUser('id') userId: string): Promise<{ message: string }> {
    await this.authService.logout(userId);
    return {
      message: 'Successfully Logged out',
    };
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:"Login the User"
  })
  @ApiResponse({
    status:200,
    description:"User successfully logged in",
    type:AuthResponseDto
  })
  @ApiResponse({
    status:401,
    description:"Unauthorized",
    type:AuthResponseDto
  })
  @ApiResponse({
    status:500,
    description:"Internal Server Error"
  })
  @ApiResponse({
    status:429,
    description:"Too Many Request Limit Reached"
  })
  async login(@Body() loginDto: LoginDto): Promise<AuthResponseDto> {
    return await this.authService.login(loginDto);
  }
}
