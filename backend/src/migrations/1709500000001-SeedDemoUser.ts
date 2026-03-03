import { MigrationInterface, QueryRunner } from 'typeorm';
import * as bcrypt from 'bcrypt';

export class SeedDemoUser1709500000001 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    const hashedPassword = await bcrypt.hash('demo123', 10);

    await queryRunner.query(
      `INSERT INTO users (email, name, password)
       VALUES ('demo@demo.com', 'Usuario Demo', $1)
       ON CONFLICT (email) DO NOTHING`,
      [hashedPassword],
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM users WHERE email = 'demo@demo.com'`);
  }
}
