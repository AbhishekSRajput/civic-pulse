import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Category, Prisma, UserRole } from '@prisma/client';
import { CreateIssueDto } from './dto/create-issue.dto';
import { UpdateIssueDto } from './dto/update-issue.dto';
import { QueryIssuesDto } from './dto/query-issues.dto';
import slugify from 'slugify';

const CATEGORY_LABELS = {
  HOUSING_JUSTICE: 'Housing Justice',
  CLIMATE_ACTION: 'Climate Action',
  DIGITAL_RIGHTS: 'Digital Rights',
  PUBLIC_HEALTH: 'Public Health',
  LABOR_RIGHTS: 'Labor Rights',
  EDUCATION_ACCESS: 'Education Access',
  INFRASTRUCTURE: 'Infrastructure',
  CIVIC_SENSE: 'Civic Sense',
} as Record<string, string>;

const AUTHOR_SELECT = {
  select: { displayName: true, authorRole: true },
} as const;

function normalizeIssue(issue: IssueWithRelations) {
  return {
    ...issue,
    category: CATEGORY_LABELS[issue.category],
    author: {
      name: issue.author.displayName,
      role: issue.author.authorRole ?? '',
    },
    metrics: {
      supports: issue.metricSupports,
      comments: issue._count?.comments ?? issue.comments?.length ?? 0,
      shares: issue.metricShares,
    },
    comments: issue.comments?.map((c) => ({
      id: c.id,
      author: c.author.displayName,
      content: c.content,
      upvotes: c.upvotes,
    })),
  };
}

type IssueWithRelations = Prisma.IssueGetPayload<{
  include: {
    author: { select: { displayName: true; authorRole: true } };
    evidenceLinks: true;
    comments: {
      include: { author: { select: { displayName: true } } };
      orderBy: { upvotes: 'desc' };
    };
    _count: { select: { comments: true } };
  };
}>;

@Injectable()
export class IssuesService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: QueryIssuesDto) {
    const { category, search, tags, page = 1, limit = 10 } = query;
    const skip = (page - 1) * limit;

    const where: Prisma.IssueWhereInput = {
      ...(category && { category }),
      ...(search && {
        OR: [
          { title: { contains: search, mode: 'insensitive' } },
          { summary: { contains: search, mode: 'insensitive' } },
        ],
      }),
      ...(tags && { tags: { hasSome: tags.split(',').map((t) => t.trim()) } }),
    };

    const [items, total] = await Promise.all([
      this.prisma.issue.findMany({
        where,
        skip,
        take: limit,
        orderBy: { publishedAt: 'desc' },
        include: {
          author: AUTHOR_SELECT,
          evidenceLinks: true,
          comments: {
            include: { author: { select: { displayName: true } } },
            orderBy: { upvotes: 'desc' },
          },
          _count: { select: { comments: true } },
        },
      }),
      this.prisma.issue.count({ where }),
    ]);

    return {
      data: items.map(normalizeIssue),
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    };
  }

  async findBySlug(slug: string) {
    const issue = await this.prisma.issue.findUnique({
      where: { slug },
      include: {
        author: AUTHOR_SELECT,
        evidenceLinks: true,
        comments: {
          include: { author: { select: { displayName: true } } },
          orderBy: { upvotes: 'desc' },
        },
        _count: { select: { comments: true } },
      },
    });

    if (!issue) throw new NotFoundException(`Issue "${slug}" not found`);
    return normalizeIssue(issue);
  }

  async create(dto: CreateIssueDto, authorId: string) {
    const slug = await this.generateUniqueSlug(dto.title);

    const issue = await this.prisma.issue.create({
      data: {
        slug,
        title: dto.title,
        summary: dto.summary,
        body: dto.body,
        category: dto.category,
        location: dto.location,
        readTimeMinutes: dto.readTimeMinutes,
        tags: dto.tags ?? [],
        authorId,
        evidenceLinks: dto.evidenceLinks
          ? { create: dto.evidenceLinks }
          : undefined,
      },
      include: {
        author: AUTHOR_SELECT,
        evidenceLinks: true,
        comments: {
          include: { author: { select: { displayName: true } } },
          orderBy: { upvotes: 'desc' },
        },
        _count: { select: { comments: true } },
      },
    });

    return normalizeIssue(issue);
  }

  async update(slug: string, dto: UpdateIssueDto, userId: string, userRole: UserRole) {
    const issue = await this.prisma.issue.findUnique({ where: { slug } });
    if (!issue) throw new NotFoundException(`Issue "${slug}" not found`);
    if (issue.authorId !== userId && userRole !== UserRole.ADMIN) {
      throw new ForbiddenException('You can only edit your own issues');
    }

    const updated = await this.prisma.issue.update({
      where: { slug },
      data: {
        ...(dto.title && { title: dto.title }),
        ...(dto.summary && { summary: dto.summary }),
        ...(dto.body && { body: dto.body }),
        ...(dto.category && { category: dto.category }),
        ...(dto.location && { location: dto.location }),
        ...(dto.readTimeMinutes && { readTimeMinutes: dto.readTimeMinutes }),
        ...(dto.tags && { tags: dto.tags }),
        ...(dto.evidenceLinks && {
          evidenceLinks: {
            deleteMany: {},
            create: dto.evidenceLinks,
          },
        }),
      },
      include: {
        author: AUTHOR_SELECT,
        evidenceLinks: true,
        comments: {
          include: { author: { select: { displayName: true } } },
          orderBy: { upvotes: 'desc' },
        },
        _count: { select: { comments: true } },
      },
    });

    return normalizeIssue(updated);
  }

  async remove(slug: string, userId: string, userRole: UserRole) {
    const issue = await this.prisma.issue.findUnique({ where: { slug } });
    if (!issue) throw new NotFoundException(`Issue "${slug}" not found`);
    if (issue.authorId !== userId && userRole !== UserRole.ADMIN) {
      throw new ForbiddenException('You can only delete your own issues');
    }

    await this.prisma.issue.delete({ where: { slug } });
    return { message: 'Issue deleted' };
  }

  private async generateUniqueSlug(title: string): Promise<string> {
    const base = slugify(title, { lower: true, strict: true });
    let slug = base;
    let count = 0;

    while (await this.prisma.issue.findUnique({ where: { slug } })) {
      count++;
      slug = `${base}-${count}`;
    }

    return slug;
  }
}
