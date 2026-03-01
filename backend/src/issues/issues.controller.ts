import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { IssuesService } from './issues.service';
import { CreateIssueDto } from './dto/create-issue.dto';
import { UpdateIssueDto } from './dto/update-issue.dto';
import { QueryIssuesDto } from './dto/query-issues.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@prisma/client';

interface AuthenticatedRequest {
  user: { id: string; email: string; role: UserRole };
}

@Controller('issues')
export class IssuesController {
  constructor(private readonly issuesService: IssuesService) {}

  @Get()
  findAll(@Query() query: QueryIssuesDto) {
    return this.issuesService.findAll(query);
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.issuesService.findBySlug(slug);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateIssueDto, @Request() req: AuthenticatedRequest) {
    return this.issuesService.create(dto, req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':slug')
  update(
    @Param('slug') slug: string,
    @Body() dto: UpdateIssueDto,
    @Request() req: AuthenticatedRequest,
  ) {
    return this.issuesService.update(slug, dto, req.user.id, req.user.role);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Delete(':slug')
  remove(@Param('slug') slug: string, @Request() req: AuthenticatedRequest) {
    return this.issuesService.remove(slug, req.user.id, req.user.role);
  }
}
