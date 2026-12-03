import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query, UseGuards, UseInterceptors } from '@nestjs/common';
import { BooksService } from './books.service.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
import { PaginationQueryDto } from './dto/pagination-query.dto.js';
import { AuthGuard } from '../auth/auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Role } from '../generated/prisma/client.js';
import { Roles } from '../auth/roles.decorator.js';
import { ResponseTimeInterceptor } from '../common/interceptors/response-time.interceptor.js';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Books')

@UseInterceptors(ResponseTimeInterceptor)
@Controller('books')
export class BooksController {
    constructor(private readonly booksService: BooksService) {}

    @Get()
    @ApiOperation({
        summary: 'Mendapatkan daftar buku',
        description: 'Mengambil daftar buku dengan pagination.'
    })
    async findAll(@Query() query: PaginationQueryDto) {
        return await this.booksService.findAll(query.page, query.limit);
    }

    @Get(':id')
    @ApiOperation({
        summary: 'Mendapatkan buku dengan id tertentu',
        description: 'Mengambil buku dengan id yang dikirim.'
    })
    async findOne(@Param('id') id: string) {
        return await this.booksService.findOne(id);
    }

    @Roles(Role.ADMIN)
    @UseGuards(AuthGuard, RolesGuard)
    @Post()
    @ApiOperation({
        summary: 'Menyimpan buku',
        description: 'Menyimpan buku dengan struktur yang sudah ditetapkan.'
    })
    async create(@Body() body: CreateBookDto) {
        
        console.log('[controller] PostBookController');

        return await this.booksService.create(body);
    }

    @Roles(Role.ADMIN)
    @UseGuards(AuthGuard, RolesGuard)
    @Patch(':id')
    @ApiOperation({
        summary: 'Memperbarui buku',
        description: 'Memperbrui buku berdasarkan id'
    })
    async update(@Param('id') id: string, @Body() body: UpdateBookDto) {
        return await this.booksService.update(id, body);
    } 

    @Roles(Role.ADMIN)
    @UseGuards(AuthGuard, RolesGuard)
    @Delete(':id')
    @HttpCode(204)
    @ApiOperation({
        summary: 'Menghapus buku',
        description: 'Menghapus buku berdasarkan id.'
    })
    async remove(@Param('id') id: string) {
        await this.booksService.delete(id);
    }
}
