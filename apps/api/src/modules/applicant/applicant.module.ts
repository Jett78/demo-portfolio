import { Module } from '@nestjs/common';
import { ApplicantController } from './applicant.controller';
import { ApplicantService } from './applicant.service';
import { ApplicantRepository } from './applicant.repository';
import { DbModule } from '../../db/db.module';

@Module({
  imports: [DbModule],
  controllers: [ApplicantController],
  providers: [ApplicantService, ApplicantRepository],
  exports: [ApplicantService],
})
export class ApplicantModule {}
