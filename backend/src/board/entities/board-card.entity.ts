import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { BoardColumn } from './board-column.entity.js';
import { Tag } from './tag.entity.js';
import { User } from '../../users/entities/user.entity.js';

@Entity('board_cards')
export class BoardCard {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'column_id' })
  columnId: string;

  @Column()
  title: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column()
  position: number;

  @Column({ name: 'created_by' })
  createdBy: string;

  @Column({ type: 'varchar', nullable: true })
  priority: string | null;

  @Column({ name: 'due_date', type: 'date', nullable: true })
  dueDate: string | null;

  @Column({ name: 'assignee_name', type: 'varchar', nullable: true })
  assigneeName: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => BoardColumn, (col) => col.cards)
  @JoinColumn({ name: 'column_id' })
  column: BoardColumn;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'created_by' })
  creator: User;

  @ManyToMany(() => Tag, (tag) => tag.cards, { eager: true })
  @JoinTable({
    name: 'board_cards_tags',
    joinColumn: { name: 'card_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'tag_id', referencedColumnName: 'id' },
  })
  tags: Tag[];
}
