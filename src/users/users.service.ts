import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import * as bcrypt from 'bcrypt';

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class UsersService {
  constructor(private readonly databaseService: DatabaseService) {}

  async findAll(): Promise<Omit<User, 'password'>[]> {
    const users = await this.databaseService.query(
      'SELECT id, username, email, firstName, lastName, createdAt, updatedAt FROM users',
    );
    return users;
  }

  async findOne(id: number): Promise<Omit<User, 'password'>> {
    const users = await this.databaseService.query(
      'SELECT id, username, email, firstName, lastName, createdAt, updatedAt FROM users WHERE id = ?',
      [id],
    );

    if (!users || users.length === 0) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return users[0];
  }

  async findByUsername(username: string): Promise<User | null> {
    const users = await this.databaseService.query(
      'SELECT * FROM users WHERE username = ?',
      [username],
    );

    return users.length > 0 ? users[0] : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const users = await this.databaseService.query(
      'SELECT * FROM users WHERE email = ?',
      [email],
    );

    return users.length > 0 ? users[0] : null;
  }

  async create(data: {
    username: string;
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
  }): Promise<Omit<User, 'password'>> {
    // Check if username already exists
    const existingUser = await this.findByUsername(data.username);
    if (existingUser) {
      throw new ConflictException('Username already exists');
    }

    // Check if email already exists
    const existingEmail = await this.findByEmail(data.email);
    if (existingEmail) {
      throw new ConflictException('Email already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const result = await this.databaseService.query(
      'INSERT INTO users (username, email, password, firstName, lastName) VALUES (?, ?, ?, ?, ?)',
      [
        data.username,
        data.email,
        hashedPassword,
        data.firstName || null,
        data.lastName || null,
      ],
    );

    return this.findOne(result.insertId);
  }

  async update(
    id: number,
    data: {
      username?: string;
      email?: string;
      password?: string;
      firstName?: string;
      lastName?: string;
    },
  ): Promise<Omit<User, 'password'>> {
    // Check if user exists
    await this.findOne(id);

    const updates: string[] = [];
    const values: any[] = [];

    if (data.username !== undefined) {
      const existingUser = await this.findByUsername(data.username);
      if (existingUser && existingUser.id !== id) {
        throw new ConflictException('Username already exists');
      }
      updates.push('username = ?');
      values.push(data.username);
    }

    if (data.email !== undefined) {
      const existingEmail = await this.findByEmail(data.email);
      if (existingEmail && existingEmail.id !== id) {
        throw new ConflictException('Email already exists');
      }
      updates.push('email = ?');
      values.push(data.email);
    }

    if (data.password !== undefined) {
      const hashedPassword = await bcrypt.hash(data.password, 10);
      updates.push('password = ?');
      values.push(hashedPassword);
    }

    if (data.firstName !== undefined) {
      updates.push('firstName = ?');
      values.push(data.firstName);
    }

    if (data.lastName !== undefined) {
      updates.push('lastName = ?');
      values.push(data.lastName);
    }

    if (updates.length === 0) {
      return this.findOne(id);
    }

    updates.push('updatedAt = NOW()');
    values.push(id);

    await this.databaseService.query(
      `UPDATE users SET ${updates.join(', ')} WHERE id = ?`,
      values,
    );

    return this.findOne(id);
  }

  async remove(id: number): Promise<{ message: string }> {
    // Check if user exists
    await this.findOne(id);

    await this.databaseService.query('DELETE FROM users WHERE id = ?', [id]);

    return { message: `User with ID ${id} has been deleted` };
  }
}
