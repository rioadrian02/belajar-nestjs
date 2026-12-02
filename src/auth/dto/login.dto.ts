import { IsString, IsNotEmpty, IsEmail, MinLength  } from "class-validator";

export class LoginDto {
    @IsEmail()
    email: string;
    @IsString()
    @IsNotEmpty()
    password: string
}