import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class JobCountryEntity {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiPropertyOptional()
  code: string;

  @ApiPropertyOptional()
  flagEmoji: string;

  @ApiPropertyOptional()
  imageKey: string;

  @ApiProperty()
  region: string;

  @ApiProperty()
  sortOrder: number;

  @ApiProperty()
  isActive: boolean;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  constructor(partial: Record<string, any>) {
    this.id = partial.id;
    this.name = partial.name;
    this.code = partial.code ?? undefined;
    this.flagEmoji = partial.flagEmoji ?? undefined;
    this.imageKey = partial.imageKey ?? undefined;
    this.region = partial.region;
    this.sortOrder = partial.sortOrder;
    this.isActive = partial.isActive;
    this.createdAt = partial.createdAt;
    this.updatedAt = partial.updatedAt;
  }
}
