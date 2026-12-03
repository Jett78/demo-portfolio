import { Module } from '@nestjs/common';
import { JobCountryController } from './job-country.controller';
import { JobCountryService } from './job-country.service';
import { JobCountryRepository } from './job-country.repository';
import { DbModule } from '../../db/db.module';

@Module({
  imports: [DbModule],
  controllers: [JobCountryController],
  providers: [JobCountryService, JobCountryRepository],
  exports: [JobCountryService],
})
export class JobCountryModule {}
