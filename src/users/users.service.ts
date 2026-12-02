import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { Prisma } from '../generated/prisma/client.js';

@Injectable()
export class UsersService {
    constructor(private readonly prisma:PrismaService) {}

    async findAll() {
        return await this.prisma.user.findMany({
            omit: {
                password: true
            },
            orderBy: { createdAt: 'desc'}
        });
    }

    async findOne(id: string) {
        const user = await this.prisma.user.findFirst({ 
            where: { id },
            omit: {
                password: true
            },
        });
        
        if(!user) {
            throw new NotFoundException(`User dengan id ${id} tidak ditemukan`);
        }

        return user;
    }

    async findByEmail(email: string) {
        return await this.prisma.user.findFirst({
            where: {
                email
            }
        });
    }
    
    async create(data: CreateUserDto) {
        try {
            return await this.prisma.user.create({ 
                data,
                omit: {
                    password: true
                }
             });
        } catch (error) {
            if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
                throw new ConflictException('Email sudah terdaftar');
            }

            throw error;
        }
    }
}
