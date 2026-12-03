import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { ApplicantRepository, ApplicantFilters } from './applicant.repository';
import { CreateApplicantDto } from './dto/create-applicant.dto';
import { UpdateApplicantDto } from './dto/update-applicant.dto';
import { GetApplicantsQueryDto } from './dto/get-applicants-query.dto';

@Injectable()
export class ApplicantService {
  private readonly logger = new Logger(ApplicantService.name);

  constructor(private readonly repository: ApplicantRepository) {}

  async create(dto: CreateApplicantDto) {
    try {
      return await this.repository.create({
        jobId: dto.jobId,
        fullName: dto.fullName,
        phone: dto.phone,
        email: dto.email,
        dateOfBirth: dto.dateOfBirth,
        gender: dto.gender,
        maritalStatus: dto.maritalStatus,
        passportNumber: dto.passportNumber,
        passportExpiry: dto.passportExpiry,
        province: dto.province,
        district: dto.district,
        currentAddress: dto.currentAddress,
        educationLevel: dto.educationLevel,
        heightCm: dto.heightCm,
        weightKg: dto.weightKg,
        message: dto.message,
        status: 'new',
      });
    } catch (error) {
      this.logger.error(`Failed to create applicant: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findAll(query: GetApplicantsQueryDto) {
    try {
      const { skip = 0, take = 10, search, status, jobId } = query;
      const [data, total] = await Promise.all([
        this.repository.findAll({ skip, take, search, status: status as ApplicantFilters['status'], jobId }),
        this.repository.count({ search, status: status as ApplicantFilters['status'], jobId }),
      ]);
      return { data, total, skip, take, hasMore: skip + take < total };
    } catch (error) {
      this.logger.error(`Failed to fetch applicants: ${error.message}`, error.stack);
      throw error;
    }
  }

  async findOne(id: string) {
    try {
      const applicant = await this.repository.findById(id);
      if (!applicant) {
        throw new NotFoundException(`Applicant with id "${id}" not found`);
      }
      return applicant;
    } catch (error) {
      this.logger.error(`Failed to fetch applicant: ${error.message}`, error.stack);
      throw error;
    }
  }

  async update(id: string, dto: UpdateApplicantDto) {
    try {
      const existing = await this.repository.findById(id);
      if (!existing) {
        throw new NotFoundException(`Applicant with id "${id}" not found`);
      }
      return await this.repository.update(id, {
        status: dto.status as ApplicantFilters['status'],
        adminNotes: dto.adminNotes,
      });
    } catch (error) {
      this.logger.error(`Failed to update applicant: ${error.message}`, error.stack);
      throw error;
    }
  }

  async remove(id: string) {
    try {
      const applicant = await this.repository.findById(id);
      if (!applicant) {
        throw new NotFoundException(`Applicant with id "${id}" not found`);
      }
      await this.repository.delete(id);
      return { message: 'Applicant deleted successfully' };
    } catch (error) {
      this.logger.error(`Failed to delete applicant: ${error.message}`, error.stack);
      throw error;
    }
  }
}
