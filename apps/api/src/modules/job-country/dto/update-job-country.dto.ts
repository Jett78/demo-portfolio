import { PartialType } from '@nestjs/swagger';
import { CreateJobCountryDto } from './create-job-country.dto';

export class UpdateJobCountryDto extends PartialType(CreateJobCountryDto) {}
