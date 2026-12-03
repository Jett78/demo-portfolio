import { IsOptional, IsString, IsEnum } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export enum ApplicantStatus {
  NEW = 'new',
  SHORTLISTED = 'shortlisted',
  SCREENING = 'screening',
  MEDICAL = 'medical',
  VISA = 'visa',
  DEPLOYED = 'deployed',
  REJECTED = 'rejected',
}

export class UpdateApplicantDto {
  @ApiPropertyOptional({ enum: ApplicantStatus })
  @IsOptional()
  @IsEnum(ApplicantStatus)
  status?: ApplicantStatus;

  @ApiPropertyOptional({ example: 'Called on 2026-12-05, documents verified.' })
  @IsOptional()
  @IsString()
  adminNotes?: string;
}
