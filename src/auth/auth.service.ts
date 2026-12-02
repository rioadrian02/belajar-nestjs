import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service.js';
import { CreateUserDto } from '../users/dto/create-user.dto.js';
import * as bcrypt from 'bcryptjs';
import { LoginDto } from './dto/login.dto.js';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService
    ) {}

    async register({ name, email, password}: CreateUserDto) {
        const hashedPassword = await bcrypt.hash(password, 10);

        return await this.usersService.create({ name, email, password: hashedPassword });
    }

    async login({email, password}: LoginDto) {
        const user = await this.usersService.findByEmail(email);

        if(!user) {
            throw new UnauthorizedException('Email atau password salah')
        }

        const isPasswordRight = await bcrypt.compare(password, user.password);

        if(!isPasswordRight) {
            throw new UnauthorizedException('Email atau password salah')
        }

        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role
        }

        const accessToken = await this.jwtService.signAsync(payload);

        return {
            accessToken
        }
    }
}
