import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Category } from '@prisma/client';
import { CreateCampaignDto } from './dto/create-campaign.dto';
import { UpdateCampaignDto } from './dto/update-campaign.dto';

const CATEGORY_LABELS: Record<Category, string> = {
  HOUSING_JUSTICE: 'Housing Justice',
  CLIMATE_ACTION: 'Climate Action',
  DIGITAL_RIGHTS: 'Digital Rights',
  PUBLIC_HEALTH: 'Public Health',
  LABOR_RIGHTS: 'Labor Rights',
  EDUCATION_ACCESS: 'Education Access',
  INFRASTRUCTURE: 'Infrastructure',
  CIVIC_SENSE: 'Civic Sense',
};

const STATUS_LABELS: Record<string, string> = {
  COLLECTING_SIGNATURES: 'Collecting Signatures',
  COMMUNITY_VOTING: 'Community Voting',
  VOLUNTEER_ONBOARDING: 'Volunteer Onboarding',
  ACTIVE: 'Active',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

function normalizeCampaign(c: { category: Category; status: string; [key: string]: unknown }) {
  return {
    ...c,
    category: CATEGORY_LABELS[c.category],
    status: STATUS_LABELS[c.status] ?? c.status,
  };
}

@Injectable()
export class CampaignsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const campaigns = await this.prisma.campaign.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return campaigns.map(normalizeCampaign);
  }

  async findOne(id: string) {
    const campaign = await this.prisma.campaign.findUnique({ where: { id } });
    if (!campaign) throw new NotFoundException(`Campaign "${id}" not found`);
    return normalizeCampaign(campaign);
  }

  async create(dto: CreateCampaignDto) {
    const campaign = await this.prisma.campaign.create({ data: dto });
    return normalizeCampaign(campaign);
  }

  async update(id: string, dto: UpdateCampaignDto) {
    const campaign = await this.prisma.campaign.findUnique({ where: { id } });
    if (!campaign) throw new NotFoundException(`Campaign "${id}" not found`);

    const updated = await this.prisma.campaign.update({ where: { id }, data: dto });
    return normalizeCampaign(updated);
  }
}
