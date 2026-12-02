import { IsInt, IsNotEmpty, IsString, Min } from "class-validator";

export class CreateBookDto {
    @IsNotEmpty()
    @IsString()
    title: string

    @IsNotEmpty()
    @IsString()
    author: string

    @IsNotEmpty()
    @IsString()
    isbn: string

    @IsInt()
    @Min(0)
    stok: number
}