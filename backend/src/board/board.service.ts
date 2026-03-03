import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { BoardColumn } from './entities/board-column.entity.js';
import { BoardCard } from './entities/board-card.entity.js';
import { CreateCardDto } from './dto/create-card.dto.js';

@Injectable()
export class BoardService {
  constructor(
    @InjectRepository(BoardColumn)
    private readonly columnsRepository: Repository<BoardColumn>,
    @InjectRepository(BoardCard)
    private readonly cardsRepository: Repository<BoardCard>,
    private readonly dataSource: DataSource,
  ) {}

  async findAllColumns(): Promise<BoardColumn[]> {
    return this.columnsRepository.find({ order: { position: 'ASC' } });
  }

  async findAllCards(): Promise<BoardCard[]> {
    return this.cardsRepository.find({
      relations: ['tags'],
      order: { position: 'ASC' },
    });
  }

  async createCard(dto: CreateCardDto, userId: string): Promise<BoardCard> {
    // Busca a primeira coluna (menor position)
    const firstColumn = await this.columnsRepository.findOne({
      where: {},
      order: { position: 'ASC' },
    });

    if (!firstColumn) {
      throw new NotFoundException('Nenhuma coluna encontrada no board');
    }

    // Calcula a proxima posicao na primeira coluna
    const lastCard = await this.cardsRepository.findOne({
      where: { columnId: firstColumn.id },
      order: { position: 'DESC' },
    });
    const nextPosition = lastCard ? lastCard.position + 1 : 1;

    const card = this.cardsRepository.create({
      title: dto.title,
      description: dto.description ?? null,
      priority: dto.priority ?? null,
      dueDate: dto.dueDate ?? null,
      columnId: firstColumn.id,
      position: nextPosition,
      createdBy: userId,
    });

    const saved = await this.cardsRepository.save(card);

    // Retorna com as relations carregadas
    return this.cardsRepository.findOneOrFail({
      where: { id: saved.id },
      relations: ['tags'],
    });
  }

  async moveCard(
    cardId: string,
    newColumnId: string,
    newPosition: number,
  ): Promise<void> {
    await this.dataSource.transaction(async (manager) => {
      const card = await manager.findOne(BoardCard, {
        where: { id: cardId },
      });

      if (!card) {
        throw new NotFoundException('Card nao encontrado');
      }

      const oldColumnId = card.columnId;
      const oldPosition = card.position;

      // Se mudou de coluna, reordena a coluna de origem
      if (oldColumnId !== newColumnId) {
        await manager
          .createQueryBuilder()
          .update(BoardCard)
          .set({ position: () => 'position - 1' })
          .where('column_id = :colId AND position > :pos', {
            colId: oldColumnId,
            pos: oldPosition,
          })
          .execute();

        // Abre espaco na coluna de destino
        await manager
          .createQueryBuilder()
          .update(BoardCard)
          .set({ position: () => 'position + 1' })
          .where('column_id = :colId AND position >= :pos', {
            colId: newColumnId,
            pos: newPosition,
          })
          .execute();
      } else {
        // Mesma coluna: desloca as posicoes entre a antiga e a nova
        if (newPosition > oldPosition) {
          await manager
            .createQueryBuilder()
            .update(BoardCard)
            .set({ position: () => 'position - 1' })
            .where(
              'column_id = :colId AND id != :cardId AND position > :oldPos AND position <= :newPos',
              { colId: newColumnId, cardId, oldPos: oldPosition, newPos: newPosition },
            )
            .execute();
        } else if (newPosition < oldPosition) {
          await manager
            .createQueryBuilder()
            .update(BoardCard)
            .set({ position: () => 'position + 1' })
            .where(
              'column_id = :colId AND id != :cardId AND position >= :newPos AND position < :oldPos',
              { colId: newColumnId, cardId, oldPos: oldPosition, newPos: newPosition },
            )
            .execute();
        }
      }

      // Atualiza o card movido
      await manager.update(BoardCard, cardId, {
        columnId: newColumnId,
        position: newPosition,
      });
    });
  }
}
