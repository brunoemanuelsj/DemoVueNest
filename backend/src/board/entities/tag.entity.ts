import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { BoardCard } from './board-card.entity.js';

@Entity('tags')
export class Tag {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  color: string;

  @ManyToMany(() => BoardCard, (card) => card.tags)
  cards: BoardCard[];
}
