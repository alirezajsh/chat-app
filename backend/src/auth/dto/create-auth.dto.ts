import { IsEmail, IsNotEmpty, IsString, Length, MinLength } from 'class-validator';


export class CreateAuthDto {
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(4)
    password: string;

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    @Length(3, 100)
    username: string;
}
