import { Controller, Get, UseGuards, Request, Res } from '@nestjs/common';
import { Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { GoogleAuthGuard } from './guards/google-auth.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

interface GoogleCallbackRequest {
  user: { accessToken: string };
}

interface AuthenticatedRequest {
  user: { id: string; email: string; role: string };
}

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly config: ConfigService,
  ) {}

  /** Step 1 — redirect browser to Google consent screen */
  @Get('google')
  @UseGuards(GoogleAuthGuard)
  googleAuth() {
    // Passport handles the redirect — nothing to return
  }

  /** Step 2 — Google redirects here after user consents */
  @Get('google/callback')
  @UseGuards(GoogleAuthGuard)
  googleCallback(@Request() req: GoogleCallbackRequest, @Res() res: Response) {
    const { accessToken } = req.user;
    const frontendUrl = this.config.get<string>('frontendUrl');
    res.redirect(`${frontendUrl}/auth/callback?token=${accessToken}`);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMe(@Request() req: AuthenticatedRequest) {
    return this.authService.getMe(req.user.id);
  }
}
