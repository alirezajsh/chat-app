import { Injectable , ConflictException, NotFoundException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto.js';
import { UpdateAuthDto } from './dto/update-auth.dto.js';
import { CreateUserDto } from '../users/dto/create-user.dto.js';
import { UsersService } from '../users/users.service.js';
import { LoginAuthDto } from './dto/login-auth.dto.js';

@Injectable()
export class AuthService {
  constructor(private usersService:UsersService) {}
  async signup(createAuthDto: CreateAuthDto) {
    return this.usersService.create(createAuthDto);
  }

  async login(loginAuthDto:LoginAuthDto){
    return this.usersService.isValidUser(loginAuthDto);
  }
}
