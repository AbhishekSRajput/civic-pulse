import { IsString, IsNotEmpty, IsEnum, IsInt, IsOptional, Min } from 'class-validator';
import { Category, CampaignStatus } from '@prisma/client';

export class CreateCampaignDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsString()
  @IsNotEmpty()
  city!: string;

  @IsEnum(Category)
  category!: Category;

  @IsEnum(CampaignStatus)
  @IsOptional()
  status?: CampaignStatus;

  @IsInt()
  @Min(1)
  goal!: number;

  @IsString()
  @IsOptional()
  issueId?: string;
}
