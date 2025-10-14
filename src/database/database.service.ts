import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import * as mysql from 'mysql2/promise';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private connection: mysql.Connection;

  async onModuleInit() {
    try {
      this.connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT) || 3306,
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'nestjs_auth_db',
        ssl: {
          rejectUnauthorized: false,
        },
      });
      console.log('Database connected successfully');
    } catch (error) {
      console.error('Database connection failed:', error.message);
      throw error;
    }
  }

  async onModuleDestroy() {
    if (this.connection) {
      await this.connection.end();
      console.log('Database connection closed');
    }
  }

  getConnection(): mysql.Connection {
    if (!this.connection) {
      throw new Error('Database connection is not established');
    }
    return this.connection;
  }

  async query(sql: string, values?: any[]): Promise<any> {
    const [rows] = await this.connection.execute(sql, values);
    return rows;
  }
}
