import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsString, Min } from "class-validator";

export class CreateBookDto {
    @ApiProperty({
        example: "DSA Books",
        description: "judul buku"
    })
    @IsNotEmpty()
    @IsString()
    title: string

    @ApiProperty({
        example: 'Rio Adrian',
        description: 'Nama Penulis.',
    })
    @IsNotEmpty()
    @IsString()
    author: string

    @ApiProperty({
        example: '11228899',
        description: 'no. isbn',
    })
    @IsNotEmpty()
    @IsString()
    isbn: string

    @ApiProperty({
        example: 10,
        description: 'Jumlah buku.',
    })
    @IsInt()
    @Min(0)
    stok: number
}