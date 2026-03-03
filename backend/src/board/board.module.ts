import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BoardController } from './board.controller.js';
import { BoardService } from './board.service.js';
import { BoardColumn } from './entities/board-column.entity.js';
import { BoardCard } from './entities/board-card.entity.js';
import { Tag } from './entities/tag.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([BoardColumn, BoardCard, Tag])],
  controllers: [BoardController],
  providers: [BoardService],
})
export class BoardModule {}
