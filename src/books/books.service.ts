import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookDto } from './dto/request/create-book.dto.js';
import { UpdateBookDto } from './dto/request/update-book.dto.js';

@Injectable()
export class BooksService {
    constructor(private readonly prisma: PrismaService){}

    async findAll(page: number, limit: number) {
        const [data, total] = await Promise.all([
            this.prisma.book.findMany({
                skip: (page - 1) * limit,
                take: limit,
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.book.count()
        ]);

        return { data, meta: { page, limit, total } };
    }

    async findOne(id: string) {
        const book = await this.prisma.book.findUnique({ where: { id } });

        if (!book) {
            throw new NotFoundException(`Buku dengan id ${id} tidak ditemukan`);
        }

        return book;
    }

    async create(data: CreateBookDto) {
       return await this.prisma.book.create({ data })
    }

    async update(id: string, data: UpdateBookDto) {
        await this.findOne(id);

        return await this.prisma.book.update({
            where: {
                id
            },
            data
        });
    }

    async delete(id: string) {
        await this.findOne(id);
        
        await this.prisma.book.delete({ where: { id }})
    }
}
