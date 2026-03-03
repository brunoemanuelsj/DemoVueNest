import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { BoardCard } from './board-card.entity.js';

@Entity('board_columns')
export class BoardColumn {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  position: number;

  @Column({ type: 'varchar', nullable: true })
  color: string | null;

  @OneToMany(() => BoardCard, (card) => card.column)
  cards: BoardCard[];
}
