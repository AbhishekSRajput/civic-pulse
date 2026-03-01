import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCommentDto } from './dto/create-comment.dto';

@Injectable()
export class CommentsService {
  constructor(private prisma: PrismaService) {}

  async findByIssueSlug(slug: string) {
    const issue = await this.prisma.issue.findUnique({ where: { slug } });
    if (!issue) throw new NotFoundException(`Issue "${slug}" not found`);

    const comments = await this.prisma.comment.findMany({
      where: { issueId: issue.id },
      orderBy: { upvotes: 'desc' },
      include: { author: { select: { displayName: true } } },
    });

    return comments.map((c) => ({
      id: c.id,
      author: c.author.displayName,
      content: c.content,
      upvotes: c.upvotes,
      createdAt: c.createdAt,
    }));
  }

  async create(slug: string, dto: CreateCommentDto, authorId: string) {
    const issue = await this.prisma.issue.findUnique({ where: { slug } });
    if (!issue) throw new NotFoundException(`Issue "${slug}" not found`);

    const comment = await this.prisma.comment.create({
      data: {
        content: dto.content,
        issueId: issue.id,
        authorId,
      },
      include: { author: { select: { displayName: true } } },
    });

    return {
      id: comment.id,
      author: comment.author.displayName,
      content: comment.content,
      upvotes: comment.upvotes,
      createdAt: comment.createdAt,
    };
  }

  async upvote(id: string) {
    const comment = await this.prisma.comment.findUnique({ where: { id } });
    if (!comment) throw new NotFoundException(`Comment "${id}" not found`);

    const updated = await this.prisma.comment.update({
      where: { id },
      data: { upvotes: { increment: 1 } },
      include: { author: { select: { displayName: true } } },
    });

    return { id: updated.id, upvotes: updated.upvotes };
  }
}
