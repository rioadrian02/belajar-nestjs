import { IsInt, Min, IsOptional, Max } from "class-validator";
import { Type } from "class-transformer";
import { ApiPropertyOptional } from "@nestjs/swagger";

export class PaginationQueryDto {
    @ApiPropertyOptional({
        example: 1,
        description: "Jumlah halaman",
    })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    page: number = 1

    @ApiPropertyOptional({
        example: 10,
        description: "Jumlah data yang ditampilkan dalam halaman",
    })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    @Max(50)
    limit: number = 10
}