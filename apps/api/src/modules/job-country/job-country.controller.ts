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
import { JobCountryService } from './job-country.service';
import { CreateJobCountryDto } from './dto/create-job-country.dto';
import { UpdateJobCountryDto } from './dto/update-job-country.dto';
import { GetJobCountriesQueryDto } from './dto/get-job-countries-query.dto';
import { JobCountryEntity } from './entities/job_country.entity';

@ApiTags('job-countries')
@Controller('job-countries')
export class JobCountryController {
  constructor(private readonly service: JobCountryService) {}

  @Post()
  @RequirePermissions('jobcountry.create')
  @ApiOperation({ summary: 'Create a new job country' })
  @ApiResponse({ status: 201, description: 'JobCountry created successfully', type: JobCountryEntity })
  async create(@Body() dto: CreateJobCountryDto) {
    const row = await this.service.create(dto);
    return {
      success: true,
      statusCode: 201,
      message: 'JobCountry created successfully',
      data: new JobCountryEntity(row),
    };
  }

  @AllowAnonymous()
  @Get()
  @ApiOperation({ summary: 'Get all job countrys with pagination' })
  async findAll(@Query() query: GetJobCountriesQueryDto) {
    const result = await this.service.findAll(query);
    return {
      success: true,
      statusCode: 200,
      message: 'JobCountrys fetched successfully',
      data: result.data.map((row) => new JobCountryEntity(row)),
      total: result.total,
      skip: result.skip,
      take: result.take,
      hasMore: result.hasMore,
    };
  }

  @AllowAnonymous()
  @Get(':id')
  @ApiOperation({ summary: 'Get a job country by ID' })
  @ApiParam({ name: 'id', description: 'JobCountry UUID' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const row = await this.service.findOne(id);
    return {
      success: true,
      statusCode: 200,
      message: 'JobCountry fetched successfully',
      data: new JobCountryEntity(row),
    };
  }

  @Put(':id')
  @RequirePermissions('jobcountry.edit')
  @ApiOperation({ summary: 'Update a job country' })
  @ApiParam({ name: 'id', description: 'JobCountry UUID' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateJobCountryDto,
  ) {
    const row = await this.service.update(id, dto);
    return {
      success: true,
      statusCode: 200,
      message: 'JobCountry updated successfully',
      data: new JobCountryEntity(row),
    };
  }

  @Delete(':id')
  @RequirePermissions('jobcountry.delete')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a job country' })
  @ApiParam({ name: 'id', description: 'JobCountry UUID' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    const result = await this.service.remove(id);
    return {
      success: true,
      statusCode: 200,
      message: result.message,
    };
  }
}
