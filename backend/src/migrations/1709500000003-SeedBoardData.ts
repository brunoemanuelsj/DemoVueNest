import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeedBoardData1709500000003 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Busca o usuario demo para usar como created_by
    const [demoUser] = await queryRunner.query(
      `SELECT id FROM users WHERE email = 'demo@demo.com' LIMIT 1`,
    );

    if (!demoUser) {
      throw new Error(
        'Usuario demo nao encontrado. Execute a seed SeedDemoUser antes.',
      );
    }

    const userId = demoUser.id;

    // -- Tags --
    await queryRunner.query(`
      INSERT INTO tags (id, name, color) VALUES
        ('a0000000-0000-0000-0000-000000000001', 'Bug', '#ef5350'),
        ('a0000000-0000-0000-0000-000000000002', 'Feature', '#42a5f5'),
        ('a0000000-0000-0000-0000-000000000003', 'Design', '#ab47bc'),
        ('a0000000-0000-0000-0000-000000000004', 'Urgente', '#ff9800')
      ON CONFLICT (id) DO NOTHING
    `);

    // -- Colunas do Board --
    await queryRunner.query(`
      INSERT INTO board_columns (id, title, position, color) VALUES
        ('b0000000-0000-0000-0000-000000000001', 'Backlog',       1, '#9e9e9e'),
        ('b0000000-0000-0000-0000-000000000002', 'A Fazer',       2, '#03a9f4'),
        ('b0000000-0000-0000-0000-000000000003', 'Em Progresso',  3, '#ff9800'),
        ('b0000000-0000-0000-0000-000000000004', 'Review',        4, '#9c27b0'),
        ('b0000000-0000-0000-0000-000000000005', 'Concluido',     5, '#4caf50')
      ON CONFLICT (id) DO NOTHING
    `);

    // -- Cards --
    // Backlog
    await queryRunner.query(
      `INSERT INTO board_cards (id, column_id, title, description, position, created_by, priority, due_date, assignee_name) VALUES
        ('c0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001',
         'Implementar autenticacao JWT e Refresh Token',
         'Criar guards no NestJS, strategy no Passport e integracao no Pinia persistindo em cookie httpOnly.',
         1, $1, 'Alta', NULL, 'Joao Backend'),

        ('c0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000001',
         'Paginacao na listagem de usuarios',
         'Adicionar limit e offset nos endpoints do TypeORM e paginacao no DataGrid do Vue.',
         2, $1, 'Media', '2026-03-15', 'Maria Dev'),

        ('c0000000-0000-0000-0000-000000000003', 'b0000000-0000-0000-0000-000000000001',
         'Atualizar versoes do npm (audit) e do Node',
         'Rodar npm audit, atualizar pacotes criticos e migrar projeto pra Node 20 LTS.',
         3, $1, 'Baixa', NULL, NULL),

        ('c0000000-0000-0000-0000-000000000004', 'b0000000-0000-0000-0000-000000000001',
         'Migrar banco para Postgres 16',
         NULL,
         4, $1, 'Alta', '2026-03-10', 'Equipe SRE')
      ON CONFLICT (id) DO NOTHING`,
      [userId],
    );

    // A Fazer
    await queryRunner.query(
      `INSERT INTO board_cards (id, column_id, title, description, position, created_by, priority, due_date, assignee_name) VALUES
        ('c0000000-0000-0000-0000-000000000005', 'b0000000-0000-0000-0000-000000000002',
         'Corrigir memory leak no WebSocket',
         'As conexoes Socket.io pelo Gateway do NestJS estao acumulando memoria apos 10k messages.',
         1, $1, 'Alta', '2026-03-04', 'Carlos M.'),

        ('c0000000-0000-0000-0000-000000000006', 'b0000000-0000-0000-0000-000000000002',
         'Criar Empty States no Kanban',
         'As colunas sem cards e o board vazio precisam de ilustracoes pra orientar o usuario.',
         2, $1, 'Baixa', NULL, 'Ana Silva'),

        ('c0000000-0000-0000-0000-000000000007', 'b0000000-0000-0000-0000-000000000002',
         'Exportar relatorios do Dashboard em PDF/Excel',
         NULL,
         3, $1, 'Media', NULL, 'Maria Dev')
      ON CONFLICT (id) DO NOTHING`,
      [userId],
    );

    // Em Progresso
    await queryRunner.query(
      `INSERT INTO board_cards (id, column_id, title, description, position, created_by, priority, due_date, assignee_name) VALUES
        ('c0000000-0000-0000-0000-000000000008', 'b0000000-0000-0000-0000-000000000003',
         'Criar UI Drag and Drop do Board Kanban',
         'Implementar a lib vuedraggable com suporte a optimistic updates nas stores do Pinia.',
         1, $1, 'Alta', NULL, 'Dev Sr'),

        ('c0000000-0000-0000-0000-000000000009', 'b0000000-0000-0000-0000-000000000003',
         'Refatorar componente base de Botao',
         'Unificar as classes CSS antigas dentro dos novos design tokens da Style Guide V2.',
         2, $1, 'Media', NULL, 'Ana Silva')
      ON CONFLICT (id) DO NOTHING`,
      [userId],
    );

    // Review
    await queryRunner.query(
      `INSERT INTO board_cards (id, column_id, title, description, position, created_by, priority, due_date, assignee_name) VALUES
        ('c0000000-0000-0000-0000-000000000010', 'b0000000-0000-0000-0000-000000000004',
         'Criar testes E2E com Cypress (Checkout)',
         'Cobrir o fluxo de sucesso de pagamento, recusa por cartao expirado e fraude.',
         1, $1, 'Media', NULL, 'QA Team'),

        ('c0000000-0000-0000-0000-000000000011', 'b0000000-0000-0000-0000-000000000004',
         'Otimizar indices nas consultas do relatorio',
         'Tempo de resposta da rota GET /reports/monthly esta passando de 3 segundos.',
         2, $1, 'Alta', NULL, 'Joao Backend')
      ON CONFLICT (id) DO NOTHING`,
      [userId],
    );

    // Concluido
    await queryRunner.query(
      `INSERT INTO board_cards (id, column_id, title, description, position, created_by, priority, due_date, assignee_name) VALUES
        ('c0000000-0000-0000-0000-000000000012', 'b0000000-0000-0000-0000-000000000005',
         'Configurar Pipeline CI/CD (GitHub Actions)',
         'A pipeline deve rodar pnpm install, build, testes e linting em cada Merge Request obrigatoriamente.',
         1, $1, 'Alta', '2026-02-28', 'Equipe SRE')
      ON CONFLICT (id) DO NOTHING`,
      [userId],
    );

    // -- Relacao Cards <-> Tags --
    await queryRunner.query(`
      INSERT INTO board_cards_tags (card_id, tag_id) VALUES
        -- card-1: Feature, Urgente
        ('c0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000002'),
        ('c0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000004'),
        -- card-2: Feature
        ('c0000000-0000-0000-0000-000000000002', 'a0000000-0000-0000-0000-000000000002'),
        -- card-4: Urgente
        ('c0000000-0000-0000-0000-000000000004', 'a0000000-0000-0000-0000-000000000004'),
        -- card-5: Bug, Urgente
        ('c0000000-0000-0000-0000-000000000005', 'a0000000-0000-0000-0000-000000000001'),
        ('c0000000-0000-0000-0000-000000000005', 'a0000000-0000-0000-0000-000000000004'),
        -- card-6: Design
        ('c0000000-0000-0000-0000-000000000006', 'a0000000-0000-0000-0000-000000000003'),
        -- card-7: Feature
        ('c0000000-0000-0000-0000-000000000007', 'a0000000-0000-0000-0000-000000000002'),
        -- card-8: Feature
        ('c0000000-0000-0000-0000-000000000008', 'a0000000-0000-0000-0000-000000000002'),
        -- card-9: Design, Feature
        ('c0000000-0000-0000-0000-000000000009', 'a0000000-0000-0000-0000-000000000003'),
        ('c0000000-0000-0000-0000-000000000009', 'a0000000-0000-0000-0000-000000000002'),
        -- card-11: Bug
        ('c0000000-0000-0000-0000-000000000011', 'a0000000-0000-0000-0000-000000000001'),
        -- card-12: Feature
        ('c0000000-0000-0000-0000-000000000012', 'a0000000-0000-0000-0000-000000000002')
      ON CONFLICT (card_id, tag_id) DO NOTHING
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DELETE FROM board_cards_tags WHERE card_id IN (
        SELECT id FROM board_cards WHERE id LIKE 'c0000000-0000-0000-0000-0000000000%'
      )`,
    );

    await queryRunner.query(
      `DELETE FROM board_cards WHERE id LIKE 'c0000000-0000-0000-0000-0000000000%'`,
    );

    await queryRunner.query(
      `DELETE FROM board_columns WHERE id LIKE 'b0000000-0000-0000-0000-0000000000%'`,
    );

    await queryRunner.query(
      `DELETE FROM tags WHERE id LIKE 'a0000000-0000-0000-0000-0000000000%'`,
    );
  }
}
