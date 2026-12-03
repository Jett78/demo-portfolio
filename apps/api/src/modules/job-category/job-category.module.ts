import { Module } from '@nestjs/common';
import { JobCategoryController } from './job-category.controller';
import { JobCategoryService } from './job-category.service';
import { JobCategoryRepository } from './job-category.repository';
import { DbModule } from '../../db/db.module';

@Module({
  imports: [DbModule],
  controllers: [JobCategoryController],
  providers: [JobCategoryService, JobCategoryRepository],
  exports: [JobCategoryService],
})
export class JobCategoryModule {}
