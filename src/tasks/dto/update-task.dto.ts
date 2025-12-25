import { IsEnum, IsOptional, MaxLength, MinLength } from 'class-validator';
import { TaskStatus } from '../entities/task.entity';

export class UpdateTaskDto {
  @IsOptional()
  @MinLength(3)
  title?: string;

  @IsOptional()
  @MinLength(3)
  @MaxLength(255)
  description?: string;

  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;
}
