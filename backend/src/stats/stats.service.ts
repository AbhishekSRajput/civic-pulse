import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CampaignStatus } from '@prisma/client';

@Injectable()
export class StatsService {
  constructor(private prisma: PrismaService) {}

  async getStats() {
    const [storiesPublished, actionsStarted, verifiedSources] = await Promise.all([
      this.prisma.issue.count(),
      this.prisma.campaign.count({
        where: { status: { not: CampaignStatus.CANCELLED } },
      }),
      this.prisma.evidenceLink.count(),
    ]);

    return {
      storiesPublished,
      actionsStarted,
      verifiedSources,
      monthlyReaders: 914200,
    };
  }
}
