import { ApiProperty } from "@nestjs/swagger";
import { BookResponseDto } from "./book-response.dto.js";
import { PaginationMetaResponseDto } from "./pagination-meta-response.dto.js";

export class BookPaginationResponseDto {
    @ApiProperty({
        type: () => BookResponseDto,
        isArray: true
    })
    data: BookResponseDto[];

    @ApiProperty({
        type: () => PaginationMetaResponseDto
    })
    meta: PaginationMetaResponseDto
}