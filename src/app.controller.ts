import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { CurrentUser } from './common/decorators/user.decorator';
import { User } from './users/user.entity';

@Controller()
export class AppController {
  @Get()
  getHello(): { message: string; endpoints: string[] } {
    return {
      message: 'NestJS Authentication API is running!',
      endpoints: [
        'POST /auth/register - Register a new user',
        'POST /auth/login - Login user',
        'GET /auth/profile - Get user profile (protected)',
        'POST /auth/logout - Logout user (protected)',
        'GET /protected - Protected route example (protected)',
      ],
    };
  }

  @UseGuards(JwtAuthGuard)
  @Get('protected')
  getProtectedData(@CurrentUser() user: User): { 
    message: string; 
    user: Omit<User, 'password'>; 
    timestamp: Date 
  } {
    const { password, ...userWithoutPassword } = user;
    return {
      message: 'This is a protected route! You are authenticated.',
      user: userWithoutPassword,
      timestamp: new Date(),
    };
  }
}