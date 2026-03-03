import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from 'typeorm';

export class CreateBoardTables1709500000002 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Tabela de tags
    await queryRunner.createTable(
      new Table({
        name: 'tags',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'gen_random_uuid()',
          },
          {
            name: 'name',
            type: 'varchar',
          },
          {
            name: 'color',
            type: 'varchar',
          },
        ],
      }),
    );

    // Tabela de colunas do board
    await queryRunner.createTable(
      new Table({
        name: 'board_columns',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'gen_random_uuid()',
          },
          {
            name: 'title',
            type: 'varchar',
          },
          {
            name: 'position',
            type: 'int',
          },
          {
            name: 'color',
            type: 'varchar',
            isNullable: true,
          },
        ],
      }),
    );

    // Tabela de cards do board
    await queryRunner.createTable(
      new Table({
        name: 'board_cards',
        columns: [
          {
            name: 'id',
            type: 'uuid',
            isPrimary: true,
            generationStrategy: 'uuid',
            default: 'gen_random_uuid()',
          },
          {
            name: 'column_id',
            type: 'uuid',
          },
          {
            name: 'title',
            type: 'varchar',
          },
          {
            name: 'description',
            type: 'text',
            isNullable: true,
          },
          {
            name: 'position',
            type: 'int',
          },
          {
            name: 'created_by',
            type: 'uuid',
          },
          {
            name: 'priority',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'due_date',
            type: 'date',
            isNullable: true,
          },
          {
            name: 'assignee_name',
            type: 'varchar',
            isNullable: true,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
          {
            name: 'updated_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
      }),
    );

    // Tabela de juncao cards <-> tags (muitos-para-muitos)
    await queryRunner.createTable(
      new Table({
        name: 'board_cards_tags',
        columns: [
          {
            name: 'card_id',
            type: 'uuid',
          },
          {
            name: 'tag_id',
            type: 'uuid',
          },
        ],
      }),
    );

    // PK composta na tabela de juncao
    await queryRunner.query(
      `ALTER TABLE board_cards_tags ADD CONSTRAINT "PK_board_cards_tags" PRIMARY KEY (card_id, tag_id)`,
    );

    // FK board_cards -> board_columns
    await queryRunner.createForeignKey(
      'board_cards',
      new TableForeignKey({
        name: 'FK_board_cards_column',
        columnNames: ['column_id'],
        referencedTableName: 'board_columns',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    // FK board_cards -> users (created_by)
    await queryRunner.createForeignKey(
      'board_cards',
      new TableForeignKey({
        name: 'FK_board_cards_created_by',
        columnNames: ['created_by'],
        referencedTableName: 'users',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    // FK board_cards_tags -> board_cards
    await queryRunner.createForeignKey(
      'board_cards_tags',
      new TableForeignKey({
        name: 'FK_board_cards_tags_card',
        columnNames: ['card_id'],
        referencedTableName: 'board_cards',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );

    // FK board_cards_tags -> tags
    await queryRunner.createForeignKey(
      'board_cards_tags',
      new TableForeignKey({
        name: 'FK_board_cards_tags_tag',
        columnNames: ['tag_id'],
        referencedTableName: 'tags',
        referencedColumnNames: ['id'],
        onDelete: 'CASCADE',
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropTable('board_cards_tags');
    await queryRunner.dropTable('board_cards');
    await queryRunner.dropTable('board_columns');
    await queryRunner.dropTable('tags');
  }
}
