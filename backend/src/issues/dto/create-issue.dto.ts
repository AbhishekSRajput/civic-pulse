import {
  IsString,
  IsNotEmpty,
  IsArray,
  IsEnum,
  IsInt,
  IsOptional,
  IsUrl,
  Min,
  Max,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { Category } from '@prisma/client';

export class EvidenceLinkDto {
  @IsString()
  @IsNotEmpty()
  label!: string;

  @IsUrl()
  url!: string;
}

export class CreateIssueDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsString()
  @IsNotEmpty()
  summary!: string;

  @IsArray()
  @IsString({ each: true })
  body!: string[];

  @IsEnum(Category)
  category!: Category;

  @IsString()
  @IsNotEmpty()
  location!: string;

  @IsInt()
  @Min(1)
  @Max(60)
  readTimeMinutes!: number;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EvidenceLinkDto)
  @IsOptional()
  evidenceLinks?: EvidenceLinkDto[];
}
