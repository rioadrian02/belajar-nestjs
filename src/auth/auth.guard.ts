import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import { Role } from '../generated/prisma/client.js';

type JwtPayload = {
    sub: string;
    email: string;
    role: Role;
};

export type AuthRequest = Request & {
    user?: JwtPayload;
};

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private readonly jwtService: JwtService) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest<AuthRequest>();

        const authHeader = request.headers.authorization;
        const token = authHeader?.startsWith('Bearer ')
            ? authHeader.substring(7)
            : undefined;

        if (!token) {
            throw new UnauthorizedException('Token tidak ada atau tidak valid');
        }

        try {
            const payload: JwtPayload =
                await this.jwtService.verifyAsync(token);

            request.user = payload;
            
            console.log('[GUARD] AuthGuard');
            
            return true;
        } catch {
            throw new UnauthorizedException('Token tidak valid atau kedaluwarsa');
        }
    }
}