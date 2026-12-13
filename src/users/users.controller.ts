import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { Roles } from '../auth/roles.decorator.js';
import { Role } from '../generated/prisma/client.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Users')
@Roles(Role.ADMIN)
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth()
@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService) {}

    @Get() 
    @ApiOperation({
            summary: 'Mendapatkan daftar user',
            description: 'Mendapatkan daftar user yang ada.'
    })
    // @ApiResponse()
    async findAll() {
        return await this.userService.findAll();
    }

    @Get(':id')
    @ApiOperation({
            summary: 'Mendapatkan data user berdasarkan id',
            description: 'Mendapatkan data user yang ada berdasarkan id.'
    })
    async findOne(@Param('id') id: string) {
        return await this.userService.findOne(id);
    }
}
