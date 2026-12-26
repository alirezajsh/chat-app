import { IsNotEmpty, IsString, MinLength , Length} from 'class-validator';

export class LoginAuthDto {
  @IsString()
  @IsNotEmpty()
  @Length(3, 100)
  username: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(4)
  password: string;
}