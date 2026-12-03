import { IsString, IsOptional, IsBoolean, IsNumber, IsEnum, MaxLength, MinLength, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum JobRegion {
  GULF = 'GULF',
  EUROPE = 'EUROPE',
  ASIA = 'ASIA',
  OTHER = 'OTHER',
}

export class CreateJobCountryDto {
  @ApiProperty({ example: 'Qatar' })
  @IsString()
  @MinLength(2)
  @MaxLength(255)
  name: string;

  @ApiPropertyOptional({ example: 'QA' })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  code?: string;

  @ApiPropertyOptional({ example: '🇶🇦' })
  @IsOptional()
  @IsString()
  @MaxLength(16)
  flagEmoji?: string;

  @ApiPropertyOptional({ example: 'countries/qatar.jpg' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  imageKey?: string;

  @ApiPropertyOptional({ enum: JobRegion, default: JobRegion.OTHER })
  @IsOptional()
  @IsEnum(JobRegion)
  region?: JobRegion;

  @ApiPropertyOptional({ example: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  sortOrder?: number;

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
