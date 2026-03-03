import { DataSource } from 'typeorm';
import 'dotenv/config';

// Configuracao usada pelo TypeORM CLI para gerar e rodar migrations
export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT) ?? 5432,
  username: process.env.DB_USERNAME ?? 'demo',
  password: process.env.DB_PASSWORD ?? 'demo123',
  database: process.env.DB_NAME ?? 'demovuenest',
  entities: ['dist/**/*.entity.js'],
  migrations: ['dist/migrations/*.js'],
});
