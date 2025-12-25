import { Body, Controller, Delete, Get, NotFoundException, Param, Post, Put, Query } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { Pagination } from './interfaces/pagination.interface';
import { Task } from './entities/task.entity';
import { TaskQuery } from './dto/task.query';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Post()
  async create(@Body() createTaskDto: CreateTaskDto): Promise<Task> {
    return this.tasksService.create(createTaskDto);
  }

  @Get()
  async findAll(@Query() taskQuery: TaskQuery): Promise<Pagination<Task>> {
    return this.tasksService.findAll(taskQuery);
  }

  @Get(':id')
  async findOne(@Param('id') id: number): Promise<Task> {
    const task = await this.tasksService.findOne(id);

    if (task === null) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }

    return task;
  }

  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateTaskDto: UpdateTaskDto,
  ): Promise<Task> {
    const task = await this.tasksService.update(id, updateTaskDto);

    if (task === null) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }

    return task;
  }

  @Delete(':id')
  async remove(@Param('id') id: number): Promise<Task> {
    const task = await this.tasksService.remove(id);

    if (task === null) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }

    return task;
  }
}
