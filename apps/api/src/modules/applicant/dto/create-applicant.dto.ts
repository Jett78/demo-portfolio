import {
  IsString, IsOptional, IsNumber, IsUUID, IsEmail, IsDateString,
  MaxLength, MinLength, Min, Max,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateApplicantDto {
  @ApiPropertyOptional({ example: 'a1b2c3d4-0000-0000-0000-000000000000', description: 'Job ID (omit for a general application)' })
  @IsOptional()
  @IsUUID()
  jobId?: string;

  @ApiProperty({ example: 'Ram Bahadur Thapa' })
  @IsString()
  @MinLength(3)
  @MaxLength(255)
  fullName: string;

  @ApiProperty({ example: '+977-9800000000' })
  @IsString()
  @MinLength(7)
  @MaxLength(50)
  phone: string;

  @ApiProperty({ example: 'ram@example.com' })
  @IsEmail()
  @MaxLength(255)
  email: string;

  @ApiProperty({ example: '1998-05-12' })
  @IsDateString()
  dateOfBirth: string;

  @ApiProperty({ example: 'Male' })
  @IsString()
  @MaxLength(20)
  gender: string;

  @ApiPropertyOptional({ example: 'Single' })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  maritalStatus?: string;

  @ApiPropertyOptional({ example: '12345678' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  passportNumber?: string;

  @ApiPropertyOptional({ example: '2030-01-01' })
  @IsOptional()
  @IsDateString()
  passportExpiry?: string;

  @ApiProperty({ example: 'Bagmati' })
  @IsString()
  @MaxLength(100)
  province: string;

  @ApiProperty({ example: 'Kathmandu' })
  @IsString()
  @MaxLength(100)
  district: string;

  @ApiProperty({ example: 'Baneshwor, Kathmandu' })
  @IsString()
  @MaxLength(500)
  currentAddress: string;

  @ApiProperty({ example: 'SEE' })
  @IsString()
  @MaxLength(100)
  educationLevel: string;

  @ApiPropertyOptional({ example: 170 })
  @IsOptional()
  @IsNumber()
  @Min(100)
  @Max(250)
  heightCm?: number;

  @ApiPropertyOptional({ example: 65 })
  @IsOptional()
  @IsNumber()
  @Min(25)
  @Max(250)
  weightKg?: number;

  @ApiPropertyOptional({ example: 'I have 2 years of experience...' })
  @IsOptional()
  @IsString()
  message?: string;
}
