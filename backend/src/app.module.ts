import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module.js';
import { MessageModule } from './message/message.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';

@Module({
  imports: [UsersModule, MessageModule, PrismaModule, AuthModule],
  
})
export class AppModule {}