import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';
import { AllowAnonymous } from '@thallesp/nestjs-better-auth';
import { RequirePermissions } from '../../decorators/require-permissions.decorator';
import { ApplicantService } from './applicant.service';
import { CreateApplicantDto } from './dto/create-applicant.dto';
import { UpdateApplicantDto } from './dto/update-applicant.dto';
import { GetApplicantsQueryDto } from './dto/get-applicants-query.dto';
import { ApplicantEntity } from './entities/applicant.entity';

@ApiTags('applicants')
@Controller('applicants')
export class ApplicantController {
  constructor(private readonly applicantService: ApplicantService) {}

  @AllowAnonymous()
  @Post()
  @ApiOperation({ summary: 'Submit a job application (public)' })
  @ApiResponse({ status: 201, description: 'Application submitted successfully', type: ApplicantEntity })
  async create(@Body() dto: CreateApplicantDto) {
    const applicant = await this.applicantService.create(dto);
    return {
      success: true,
      statusCode: 201,
      message: 'Application submitted successfully',
      data: new ApplicantEntity(applicant),
    };
  }

  @Get()
  @RequirePermissions('applicant.read')
  @ApiOperation({ summary: 'Get all applicants with filters and pagination' })
  async findAll(@Query() query: GetApplicantsQueryDto) {
    const result = await this.applicantService.findAll(query);
    return {
      success: true,
      statusCode: 200,
      message: 'Applicants fetched successfully',
      data: result.data.map((applicant) => new ApplicantEntity(applicant)),
      total: result.total,
      skip: result.skip,
      take: result.take,
      hasMore: result.hasMore,
    };
  }

  @Get(':id')
  @RequirePermissions('applicant.read')
  @ApiOperation({ summary: 'Get an applicant by ID' })
  @ApiParam({ name: 'id', description: 'Applicant UUID' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const applicant = await this.applicantService.findOne(id);
    return {
      success: true,
      statusCode: 200,
      message: 'Applicant fetched successfully',
      data: new ApplicantEntity(applicant),
    };
  }

  @Patch(':id')
  @RequirePermissions('applicant.edit')
  @ApiOperation({ summary: 'Update an applicant status / admin notes' })
  @ApiParam({ name: 'id', description: 'Applicant UUID' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateApplicantDto,
  ) {
    const applicant = await this.applicantService.update(id, dto);
    return {
      success: true,
      statusCode: 200,
      message: 'Applicant updated successfully',
      data: new ApplicantEntity(applicant),
    };
  }

  @Delete(':id')
  @RequirePermissions('applicant.delete')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete an applicant' })
  @ApiParam({ name: 'id', description: 'Applicant UUID' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    const result = await this.applicantService.remove(id);
    return {
      success: true,
      statusCode: 200,
      message: result.message,
    };
  }
}
