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
import { JobCategoryService } from './job-category.service';
import { CreateJobCategoryDto } from './dto/create-job-category.dto';
import { UpdateJobCategoryDto } from './dto/update-job-category.dto';
import { GetJobCategoriesQueryDto } from './dto/get-job-categories-query.dto';
import { JobCategoryEntity } from './entities/job_category.entity';

@ApiTags('job-categories')
@Controller('job-categories')
export class JobCategoryController {
  constructor(private readonly service: JobCategoryService) {}

  @Post()
  @RequirePermissions('jobcategory.create')
  @ApiOperation({ summary: 'Create a new job category' })
  @ApiResponse({ status: 201, description: 'JobCategory created successfully', type: JobCategoryEntity })
  async create(@Body() dto: CreateJobCategoryDto) {
    const row = await this.service.create(dto);
    return {
      success: true,
      statusCode: 201,
      message: 'JobCategory created successfully',
      data: new JobCategoryEntity(row),
    };
  }

  @AllowAnonymous()
  @Get()
  @ApiOperation({ summary: 'Get all job categorys with pagination' })
  async findAll(@Query() query: GetJobCategoriesQueryDto) {
    const result = await this.service.findAll(query);
    return {
      success: true,
      statusCode: 200,
      message: 'JobCategorys fetched successfully',
      data: result.data.map((row) => new JobCategoryEntity(row)),
      total: result.total,
      skip: result.skip,
      take: result.take,
      hasMore: result.hasMore,
    };
  }

  @AllowAnonymous()
  @Get(':id')
  @ApiOperation({ summary: 'Get a job category by ID' })
  @ApiParam({ name: 'id', description: 'JobCategory UUID' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const row = await this.service.findOne(id);
    return {
      success: true,
      statusCode: 200,
      message: 'JobCategory fetched successfully',
      data: new JobCategoryEntity(row),
    };
  }

  @Put(':id')
  @RequirePermissions('jobcategory.edit')
  @ApiOperation({ summary: 'Update a job category' })
  @ApiParam({ name: 'id', description: 'JobCategory UUID' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateJobCategoryDto,
  ) {
    const row = await this.service.update(id, dto);
    return {
      success: true,
      statusCode: 200,
      message: 'JobCategory updated successfully',
      data: new JobCategoryEntity(row),
    };
  }

  @Delete(':id')
  @RequirePermissions('jobcategory.delete')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a job category' })
  @ApiParam({ name: 'id', description: 'JobCategory UUID' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    const result = await this.service.remove(id);
    return {
      success: true,
      statusCode: 200,
      message: result.message,
    };
  }
}
