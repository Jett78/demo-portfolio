import {
  IsString, IsOptional, IsBoolean, IsNumber, IsEnum, IsUUID, IsArray, IsDateString,
  MaxLength, MinLength, Min, Max,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum JobType {
  FULL_TIME = 'Full-time',
  CONTRACT = 'Contract',
  PART_TIME = 'Part-time',
}

export enum JobGender {
  ANY = 'Any',
  MALE = 'Male',
  FEMALE = 'Female',
}

export enum JobStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  EXPIRED = 'expired',
  CLOSED = 'closed',
}

export class CreateJobDto {
  @ApiProperty({ example: 'Assistant Cook' })
  @IsString()
  @MinLength(3)
  @MaxLength(500)
  title: string;

  @ApiPropertyOptional({ example: 'assistant-cook-doha' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  slug?: string;

  @ApiProperty({ example: 'Tota Sushi Restaurant Company' })
  @IsString()
  @MinLength(2)
  @MaxLength(255)
  company: string;

  @ApiProperty({ example: 'a1b2c3d4-0000-0000-0000-000000000000' })
  @IsUUID()
  countryId: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUUID()
  categoryId?: string;

  @ApiPropertyOptional({ enum: JobType, default: JobType.FULL_TIME })
  @IsOptional()
  @IsEnum(JobType)
  jobType?: JobType;

  @ApiPropertyOptional({ enum: JobGender, default: JobGender.ANY })
  @IsOptional()
  @IsEnum(JobGender)
  gender?: JobGender;

  @ApiPropertyOptional({ example: 1200 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  salaryAmount?: number;

  @ApiPropertyOptional({ example: 'QAR', default: 'QAR' })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  salaryCurrency?: string;

  @ApiPropertyOptional({ example: 'month', default: 'month' })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  salaryPeriod?: string;

  @ApiPropertyOptional({ example: 10, default: 1 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  vacancies?: number;

  @ApiPropertyOptional({ example: '349799' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  ltNumber?: string;

  @ApiPropertyOptional({ example: '2026-12-01' })
  @IsOptional()
  @IsDateString()
  postedDate?: string;

  @ApiPropertyOptional({ example: '2027-01-15' })
  @IsOptional()
  @IsDateString()
  deadline?: string;

  @ApiPropertyOptional({ example: 'Must have 2 years of kitchen experience.' })
  @IsOptional()
  @IsString()
  requirements?: string;

  @ApiPropertyOptional({ example: ['Food', 'Accommodation', 'Transportation'], type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  benefits?: string[];

  @ApiPropertyOptional({ example: '2+ years' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  experience?: string;

  @ApiPropertyOptional({ example: 'SEE' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  education?: string;

  @ApiPropertyOptional({ example: 21 })
  @IsOptional()
  @IsNumber()
  @Min(16)
  @Max(65)
  ageMin?: number;

  @ApiPropertyOptional({ example: 40 })
  @IsOptional()
  @IsNumber()
  @Min(16)
  @Max(65)
  ageMax?: number;

  @ApiPropertyOptional({ example: 'jobs/newspaper-ad.jpg' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  newspaperAdImage?: string;

  @ApiPropertyOptional({ default: false })
  @IsOptional()
  @IsBoolean()
  featured?: boolean;

  @ApiPropertyOptional({ enum: JobStatus, default: JobStatus.DRAFT })
  @IsOptional()
  @IsEnum(JobStatus)
  status?: JobStatus;
}
