import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { BoardService } from './board.service.js';
import { AccessTokenGuard } from '../auth/guards/access-token.guard.js';
import { MoveCardDto } from './dto/move-card.dto.js';
import { CreateCardDto } from './dto/create-card.dto.js';

@UseGuards(AccessTokenGuard)
@Controller('board')
export class BoardController {
  constructor(private readonly boardService: BoardService) {}

  @Get('columns')
  async getColumns() {
    return this.boardService.findAllColumns();
  }

  @Get('cards')
  async getCards() {
    return this.boardService.findAllCards();
  }

  @Post('cards')
  async createCard(@Body() dto: CreateCardDto, @Req() req: { user: { id: string } }) {
    return this.boardService.createCard(dto, req.user.id);
  }

  @Patch('cards/:id/move')
  async moveCard(@Param('id') id: string, @Body() dto: MoveCardDto) {
    await this.boardService.moveCard(id, dto.columnId, dto.position);
  }
}
