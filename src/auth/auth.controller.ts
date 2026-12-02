import { Body, Controller, Post, UseGuards, Get, Req, HttpCode } from '@nestjs/common';
import { CreateUserDto } from '../users/dto/create-user.dto.js';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { type AuthRequest } from './auth.guard.js';
import { AuthGuard } from './auth.guard.js';
import { Throttle } from '@nestjs/throttler';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('register')
    async register(@Body() body: CreateUserDto) {
        return this.authService.register(body);
    }  

    @Throttle({ default: {limit: 5, ttl: 60000}})
    @Post('login')
    @HttpCode(200)
    async login(@Body() body: LoginDto) {
        return this.authService.login(body);
    }

    @Get('me')
    @UseGuards(AuthGuard)
    getMe(@Req() request: AuthRequest) {
        return request.user;
    }
}
