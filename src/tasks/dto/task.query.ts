import { TaskStatus } from '../entities/task.entity';
import { IsEnum, IsOptional } from 'class-validator';
import { PaginationDto } from '../../dto/pagination.dto';

export class TaskQuery extends PaginationDto {
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;
}
