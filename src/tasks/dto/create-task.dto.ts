import { TaskStatus } from '../entities/task.entity';
import { IsEnum, IsOptional, MaxLength, MinLength } from 'class-validator';

export class CreateTaskDto {
  @MinLength(3)
  title: string;

  @MinLength(3)
  @MaxLength(255)
  description: string;

  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;
}
