import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { JobCategoryRepository } from './job-category.repository';
import { CreateJobCategoryDto } from './dto/create-job-category.dto';
import { UpdateJobCategoryDto } from './dto/update-job-category.dto';
import { GetJobCategoriesQueryDto } from './dto/get-job-categories-query.dto';

@Injectable()
export class JobCategoryService {
  private readonly logger = new Logger(JobCategoryService.name);

  constructor(private readonly repository: JobCategoryRepository) {}

  async create(dto: CreateJobCategoryDto) {
    try {
      return await this.repository.create({
        name: dto.name,
        icon: dto.icon,
        sortOrder: dto.sortOrder,
        isActive: dto.isActive,
      });
    } catch (error) {
      this.logger.error(`Failed to create job category: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findAll(query: GetJobCategoriesQueryDto) {
    try {
      const { skip = 0, take = 10, search, isActive } = query;
      const [data, total] = await Promise.all([
        this.repository.findAll({ skip, take, search, isActive }),
        this.repository.count({ search, isActive }),
      ]);
      return { data, total, skip, take, hasMore: skip + take < total };
    } catch (error) {
      this.logger.error(`Failed to fetch job categorys: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findOne(id: string) {
    try {
      const row = await this.repository.findById(id);
      if (!row) {
        throw new NotFoundException(`JobCategory with id "${id}" not found`);
      }
      return row;
    } catch (error) {
      this.logger.error(`Failed to fetch job category: ${error.message}`, error.stack);
      throw error;
    }
  }

  async update(id: string, dto: UpdateJobCategoryDto) {
    try {
      const existing = await this.repository.findById(id);
      if (!existing) {
        throw new NotFoundException(`JobCategory with id "${id}" not found`);
      }
      return await this.repository.update(id, { ...dto });
    } catch (error) {
      this.logger.error(`Failed to update job category: ${error.message}`, error.stack);
      throw error;
    }
  }

  async remove(id: string) {
    try {
      const existing = await this.repository.findById(id);
      if (!existing) {
        throw new NotFoundException(`JobCategory with id "${id}" not found`);
      }
      await this.repository.delete(id);
      return { message: 'JobCategory deleted successfully' };
    } catch (error) {
      this.logger.error(`Failed to delete job category: ${error.message}`, error.stack);
      throw error;
    }
  }
}
