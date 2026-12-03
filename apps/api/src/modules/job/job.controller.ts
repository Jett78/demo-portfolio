import {
  Controller,
  Get,
  Post,
  Put,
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
import { JobService } from './job.service';
import { CreateJobDto } from './dto/create-job.dto';
import { UpdateJobDto } from './dto/update-job.dto';
import { GetJobsQueryDto } from './dto/get-jobs-query.dto';
import { JobEntity } from './entities/job.entity';

@ApiTags('jobs')
@Controller('jobs')
export class JobController {
  constructor(private readonly jobService: JobService) {}

  @Post()
  @RequirePermissions('job.create')
  @ApiOperation({ summary: 'Create a new job' })
  @ApiResponse({ status: 201, description: 'Job created successfully', type: JobEntity })
  async create(@Body() dto: CreateJobDto) {
    const job = await this.jobService.create(dto);
    return {
      success: true,
      statusCode: 201,
      message: 'Job created successfully',
      data: new JobEntity(job),
    };
  }

  @AllowAnonymous()
  @Get()
  @ApiOperation({ summary: 'Get active jobs with filters and pagination' })
  async findAll(@Query() query: GetJobsQueryDto) {
    const result = await this.jobService.findAllPublic(query);
    return {
      success: true,
      statusCode: 200,
      message: 'Jobs fetched successfully',
      data: result.data.map((job) => new JobEntity(job)),
      total: result.total,
      skip: result.skip,
      take: result.take,
      hasMore: result.hasMore,
    };
  }

  @Get('admin/all')
  @RequirePermissions('job.read')
  @ApiOperation({ summary: 'Get all jobs (admin, any status)' })
  async findAllAdmin(@Query() query: GetJobsQueryDto) {
    const result = await this.jobService.findAllAdmin(query);
    return {
      success: true,
      statusCode: 200,
      message: 'Jobs fetched successfully',
      data: result.data.map((job) => new JobEntity(job)),
      total: result.total,
      skip: result.skip,
      take: result.take,
      hasMore: result.hasMore,
    };
  }

  @AllowAnonymous()
  @Get('counts/by-country')
  @ApiOperation({ summary: 'Count active jobs per country' })
  async countByCountry() {
    const data = await this.jobService.countByCountry();
    return {
      success: true,
      statusCode: 200,
      message: 'Job counts fetched successfully',
      data,
    };
  }

  @AllowAnonymous()
  @Get(':id')
  @ApiOperation({ summary: 'Get a job by ID' })
  @ApiParam({ name: 'id', description: 'Job UUID' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const job = await this.jobService.findOne(id);
    return {
      success: true,
      statusCode: 200,
      message: 'Job fetched successfully',
      data: new JobEntity(job),
    };
  }

  @AllowAnonymous()
  @Get('slug/:slug')
  @ApiOperation({ summary: 'Get an active job by slug' })
  @ApiParam({ name: 'slug', description: 'Job slug' })
  async findBySlug(@Param('slug') slug: string) {
    const job = await this.jobService.findBySlug(slug);
    return {
      success: true,
      statusCode: 200,
      message: 'Job fetched successfully',
      data: new JobEntity(job),
    };
  }

  @AllowAnonymous()
  @Get('slug/:slug/similar')
  @ApiOperation({ summary: 'Get similar active jobs (same country)' })
  @ApiParam({ name: 'slug', description: 'Job slug' })
  async findSimilar(@Param('slug') slug: string) {
    const jobs = await this.jobService.findSimilar(slug);
    return {
      success: true,
      statusCode: 200,
      message: 'Similar jobs fetched successfully',
      data: jobs.map((job) => new JobEntity(job)),
    };
  }

  @Put(':id')
  @RequirePermissions('job.edit')
  @ApiOperation({ summary: 'Update a job' })
  @ApiParam({ name: 'id', description: 'Job UUID' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateJobDto,
  ) {
    const job = await this.jobService.update(id, dto);
    return {
      success: true,
      statusCode: 200,
      message: 'Job updated successfully',
      data: new JobEntity(job),
    };
  }

  @Delete(':id')
  @RequirePermissions('job.delete')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a job' })
  @ApiParam({ name: 'id', description: 'Job UUID' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    const result = await this.jobService.remove(id);
    return {
      success: true,
      statusCode: 200,
      message: result.message,
    };
  }
}
