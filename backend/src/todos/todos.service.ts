import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service.js';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';

@Injectable()
export class TodosService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateTodoDto) {
    if (!dto.todo || !dto.userId) {
      throw new BadRequestException('todo and userId are required');
    }
    return this.prisma.todo.create({
      data: { todo: dto.todo, completed: dto.completed ?? false, userId: dto.userId },
    });
  }

  async findAll(limit = 30, skip = 0) {
    const todos = await this.prisma.todo.findMany({ take: limit, skip });
    const total = await this.prisma.todo.count();
    return { todos, total, skip, limit: todos.length };
  }

  async findOne(id: number) {
    const item = await this.prisma.todo.findUnique({ where: { id } });
    if (!item) throw new NotFoundException(`Todo with id '${id}' not found`);
    return item;
  }

  async update(id: number, dto: UpdateTodoDto) {
    await this.findOne(id);
    return this.prisma.todo.update({
      where: { id },
      data: { todo: dto.todo, completed: dto.completed },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    const item = await this.prisma.todo.delete({ where: { id } });
    return { ...item, isDeleted: true, deletedOn: new Date().toISOString() };
  }
}