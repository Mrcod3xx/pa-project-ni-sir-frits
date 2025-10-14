// ==========================================
// POSITIONS MODULE
// ==========================================
// This module encapsulates all position-related functionality
// It registers the controller and service for dependency injection
// Similar to UsersModule but for managing job positions
// ==========================================

import { Module } from '@nestjs/common';
import { PositionsController } from './positions.controller';
import { PositionsService } from './positions.service';

@Module({
  // Controllers: Handle HTTP requests for positions endpoints
  controllers: [PositionsController],
  
  // Providers: Services that contain business logic
  providers: [PositionsService],
  
  // Exports: Make PositionsService available to other modules if needed
  exports: [PositionsService],
})
export class PositionsModule {}
