import { Injectable, NotFoundException, ConflictException, Logger } from '@nestjs/common';
import { JobRepository } from './job.repository';
import { CreateJobDto } from './dto/create-job.dto';
import { UpdateJobDto } from './dto/update-job.dto';
import { GetJobsQueryDto } from './dto/get-jobs-query.dto';

@Injectable()
export class JobService {
  private readonly logger = new Logger(JobService.name);

  constructor(private readonly repository: JobRepository) {}

  private generateSlug(title: string) {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  async create(dto: CreateJobDto) {
    try {
      let slug = dto.slug || this.generateSlug(`${dto.title} ${dto.company}`);
      const existing = await this.repository.findBySlug(slug);
      if (existing) {
        slug = `${slug}-${Date.now().toString(36)}`;
      }

      const created = await this.repository.create({
        title: dto.title,
        slug,
        company: dto.company,
        countryId: dto.countryId,
        categoryId: dto.categoryId,
        jobType: dto.jobType ?? 'Full-time',
        gender: dto.gender ?? 'Any',
        salaryAmount: dto.salaryAmount,
        salaryCurrency: dto.salaryCurrency ?? 'QAR',
        salaryPeriod: dto.salaryPeriod ?? 'month',
        vacancies: dto.vacancies ?? 1,
        ltNumber: dto.ltNumber,
        postedDate: dto.postedDate,
        deadline: dto.deadline,
        requirements: dto.requirements,
        benefits: dto.benefits,
        experience: dto.experience,
        education: dto.education,
        ageMin: dto.ageMin,
        ageMax: dto.ageMax,
        newspaperAdImage: dto.newspaperAdImage,
        featured: dto.featured ?? false,
        status: dto.status ?? 'draft',
      });
      return created!;
    } catch (error) {
      this.logger.error(`Failed to create job: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findAllPublic(query: GetJobsQueryDto) {
    try {
      const { skip = 0, take = 10 } = query;
      const filters = { ...query, skip, take, status: 'active' as const };
      const [data, total] = await Promise.all([
        this.repository.findAll(filters),
        this.repository.count(filters),
      ]);
      return { data, total, skip, take, hasMore: skip + take < total };
    } catch (error) {
      this.logger.error(`Failed to fetch jobs: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findAllAdmin(query: GetJobsQueryDto) {
    try {
      const { skip = 0, take = 10 } = query;
      const filters = { ...query, skip, take };
      const [data, total] = await Promise.all([
        this.repository.findAll(filters),
        this.repository.count(filters),
      ]);
      return { data, total, skip, take, hasMore: skip + take < total };
    } catch (error) {
      this.logger.error(`Failed to fetch jobs: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findOne(id: string) {
    try {
      const job = await this.repository.findById(id);
      if (!job) {
        throw new NotFoundException(`Job with id "${id}" not found`);
      }
      return job;
    } catch (error) {
      this.logger.error(`Failed to fetch job: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findBySlug(slug: string) {
    try {
      const job = await this.repository.findBySlug(slug);
      if (!job || job.status !== 'active') {
        throw new NotFoundException(`Job with slug "${slug}" not found`);
      }
      return job;
    } catch (error) {
      this.logger.error(`Failed to fetch job by slug: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findSimilar(slug: string) {
    try {
      const job = await this.repository.findBySlug(slug);
      if (!job || job.status !== 'active') {
        throw new NotFoundException(`Job with slug "${slug}" not found`);
      }
      return this.repository.findSimilar(job, 3);
    } catch (error) {
      this.logger.error(`Failed to fetch similar jobs: ${error.message}`, error.stack);
      throw error;
    }
  }

  async countByCountry() {
    return this.repository.countActiveByCountry();
  }

  async update(id: string, dto: UpdateJobDto) {
    try {
      const existing = await this.repository.findById(id);
      if (!existing) {
        throw new NotFoundException(`Job with id "${id}" not found`);
      }

      if (dto.slug && dto.slug !== existing.slug) {
        const slugExists = await this.repository.findBySlug(dto.slug);
        if (slugExists) {
          throw new ConflictException(`Job with slug "${dto.slug}" already exists`);
        }
      }

      const updated = await this.repository.update(id, { ...dto });
      return updated!;
    } catch (error) {
      this.logger.error(`Failed to update job: ${error.message}`, error.stack);
      throw error;
    }
  }

  async remove(id: string) {
    try {
      const job = await this.repository.findById(id);
      if (!job) {
        throw new NotFoundException(`Job with id "${id}" not found`);
      }
      await this.repository.delete(id);
      return { message: 'Job deleted successfully' };
    } catch (error) {
      this.logger.error(`Failed to delete job: ${error.message}`, error.stack);
      throw error;
    }
  }
}
