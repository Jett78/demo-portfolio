import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { JobCountryRepository } from './job-country.repository';
import { CreateJobCountryDto } from './dto/create-job-country.dto';
import { UpdateJobCountryDto } from './dto/update-job-country.dto';
import { GetJobCountriesQueryDto } from './dto/get-job-countries-query.dto';

@Injectable()
export class JobCountryService {
  private readonly logger = new Logger(JobCountryService.name);

  constructor(private readonly repository: JobCountryRepository) {}

  async create(dto: CreateJobCountryDto) {
    try {
      return await this.repository.create({
        name: dto.name,
        code: dto.code,
        flagEmoji: dto.flagEmoji,
        imageKey: dto.imageKey,
        region: dto.region,
        sortOrder: dto.sortOrder,
        isActive: dto.isActive,
      });
    } catch (error) {
      this.logger.error(`Failed to create job country: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findAll(query: GetJobCountriesQueryDto) {
    try {
      const { skip = 0, take = 10, search, isActive } = query;
      const [data, total] = await Promise.all([
        this.repository.findAll({ skip, take, search, isActive }),
        this.repository.count({ search, isActive }),
      ]);
      return { data, total, skip, take, hasMore: skip + take < total };
    } catch (error) {
      this.logger.error(`Failed to fetch job countrys: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findOne(id: string) {
    try {
      const row = await this.repository.findById(id);
      if (!row) {
        throw new NotFoundException(`JobCountry with id "${id}" not found`);
      }
      return row;
    } catch (error) {
      this.logger.error(`Failed to fetch job country: ${error.message}`, error.stack);
      throw error;
    }
  }

  async update(id: string, dto: UpdateJobCountryDto) {
    try {
      const existing = await this.repository.findById(id);
      if (!existing) {
        throw new NotFoundException(`JobCountry with id "${id}" not found`);
      }
      return await this.repository.update(id, { ...dto });
    } catch (error) {
      this.logger.error(`Failed to update job country: ${error.message}`, error.stack);
      throw error;
    }
  }

  async remove(id: string) {
    try {
      const existing = await this.repository.findById(id);
      if (!existing) {
        throw new NotFoundException(`JobCountry with id "${id}" not found`);
      }
      await this.repository.delete(id);
      return { message: 'JobCountry deleted successfully' };
    } catch (error) {
      this.logger.error(`Failed to delete job country: ${error.message}`, error.stack);
      throw error;
    }
  }
}
