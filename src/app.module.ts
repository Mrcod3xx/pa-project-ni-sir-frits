// ==========================================
// APP MODULE (ROOT MODULE)
// ==========================================
// Main application module that imports all feature modules
// Configures global settings and dependencies
// ==========================================

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PositionsModule } from './positions/positions.module'; // ADDED: Import PositionsModule
import { DatabaseModule } from './database/database.module';

@Module({
  imports: [
    // ConfigModule: Loads environment variables from .env file
    ConfigModule.forRoot({
      isGlobal: true,      // Makes config available throughout the app
      envFilePath: '.env', // Path to environment file
    }),
    
    // DatabaseModule: Provides database connection service
    DatabaseModule,
    
    // AuthModule: Handles user authentication (register, login, JWT)
    AuthModule,
    
    // UsersModule: Manages user CRUD operations
    UsersModule,
    
    // PositionsModule: Manages job positions CRUD operations (NEWLY ADDED)
    PositionsModule,
  ],
  controllers: [AppController], // Root controller
})
export class AppModule {}
