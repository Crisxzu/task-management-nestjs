import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from './entities/task.entity';
import { Pagination } from './interfaces/pagination.interface';
import { TaskQuery } from './dto/task.query';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { UtilsService } from '../utils/utils.service';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
    private utilsService: UtilsService,
  ) {}

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    const task = this.tasksRepository.create(createTaskDto);

    await this.tasksRepository.save(task);

    return task;
  }

  async findAll(taskQuery: TaskQuery): Promise<Pagination<Task>> {
    const { page = 1, limit = 10 } = taskQuery;

    const [tasks, count] = await this.tasksRepository.findAndCount({
      take: limit,
      skip: (page - 1) * limit,
      where: {
        status: taskQuery.status,
      },
    });

    for (const task of tasks) {
      task.description = this.utilsService.truncate(task.description);
    }

    return {
      page: page,
      count: count,
      limit: limit,
      nextPage: count > page + limit,
      data: tasks,
    };
  }

  findOne(id: number): Promise<Task | null> {
    return this.tasksRepository.findOneBy({ id });
  }

  async update(id: number, updateTaskDto: UpdateTaskDto): Promise<Task | null> {
    let task = await this.findOne(id);

    if (task === null) return null;

    // With that we can update existing field
    task = await this.tasksRepository.save({
      ...task,
      ...updateTaskDto,
    });

    return task;
  }

  async remove(id: number): Promise<Task | null> {
    const task = await this.findOne(id);

    if (task === null) return null;

    await this.tasksRepository.delete(id);

    return task;
  }
}
