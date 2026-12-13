import { ApiProperty } from "@nestjs/swagger";

export class BookResponseDto {
    @ApiProperty({
        example: 'cm123abc',
        description: 'ID Buku'
    })
    id: string;

    @ApiProperty({
        example: 'Belajar NestJS',
        description: 'Judul buku.',
    })
    title: string;

    @ApiProperty({
        example: 'Rio Adrian',
        description: 'Penulis Buku'
    })
    author: string;

    @ApiProperty({
        example: '9781234567890',
        description: 'ISBN buku.',
    })
    isbn: string;

    @ApiProperty({
        example: 10,
        description: 'Stok buku'
    })
    stok: number;
}