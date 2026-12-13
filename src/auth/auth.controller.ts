import { Body, Controller, Post, UseGuards, Get, Req, HttpCode } from '@nestjs/common';
import { CreateUserDto } from '../users/dto/create-user.dto.js';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { type AuthRequest } from './auth.guard.js';
import { AuthGuard } from './auth.guard.js';
import { Throttle } from '@nestjs/throttler';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('register')
    @ApiOperation({
        summary: 'Mendaftarkan akun',
        description: 'Mendaftarkan akun ke dalam sistem'
    })
    async register(@Body() body: CreateUserDto) {
        return this.authService.register(body);
    }  

    @Throttle({ default: {limit: 5, ttl: 60000}})
    @Post('login')
    @HttpCode(200)
    @ApiOperation({
            summary: 'Masuk ke akun',
            description: 'masuk ke dalam akun yang terdaftar menggunakan email dan password'
    })
    @ApiResponse({
        status: 200,
        description: "Login berhasil"
    })
    @ApiResponse({
        status: 401,
        description: "Email atau password salah"
    })
    async login(@Body() body: LoginDto) {
        return this.authService.login(body);
    }

    @Get('me')
    @UseGuards(AuthGuard)
    @ApiOperation({
            summary: 'Melihat data akun',
            description: 'Melihat data akun sendiri.'
    })
    @ApiBearerAuth()
    getMe(@Req() request: AuthRequest) {
        return request.user;
    }
}
