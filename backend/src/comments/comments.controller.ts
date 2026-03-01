import { Controller, Get, Post, Body, Param, UseGuards, Request } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UserRole } from '@prisma/client';

interface AuthenticatedRequest {
  user: { id: string; email: string; role: UserRole };
}

@Controller()
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Get('issues/:slug/comments')
  findByIssue(@Param('slug') slug: string) {
    return this.commentsService.findByIssueSlug(slug);
  }

  @UseGuards(JwtAuthGuard)
  @Post('issues/:slug/comments')
  create(
    @Param('slug') slug: string,
    @Body() dto: CreateCommentDto,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.commentsService.create(slug, dto, req.user.id);
  }

  @Post('comments/:id/upvote')
  upvote(@Param('id') id: string) {
    return this.commentsService.upvote(id);
  }
}
