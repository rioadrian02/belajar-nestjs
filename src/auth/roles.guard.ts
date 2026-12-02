import { ExecutionContext, Injectable } from "@nestjs/common";
import { CanActivate } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { type AuthRequest } from "./auth.guard.js";
import { ROLES_KEY } from "./roles.decorator.js";
import { ForbiddenException } from "@nestjs/common";


@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private readonly reflector: Reflector) {}

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest<AuthRequest>();
        const user = request.user;

        const requiredRoles = this.reflector.getAllAndOverride(
            ROLES_KEY,
            [context.getHandler(), context.getClass()]
        )

        if(!requiredRoles) {
            return true;
        }

        if(!user || !requiredRoles.includes(user.role)){
            throw new ForbiddenException('Anda tidak memiliki akses');
        }

        console.log('[GUARD] RolesGuard');

        return true;
    }
}