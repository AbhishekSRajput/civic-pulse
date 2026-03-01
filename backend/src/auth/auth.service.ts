import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Profile } from 'passport-google-oauth20';
import { PrismaService } from '../prisma/prisma.service';
import { User } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async googleLogin(profile: Profile) {
    const googleId = profile.id;
    const email = profile.emails?.[0]?.value ?? `${googleId}@google.oauth`;
    const displayName = profile.displayName ?? email;
    const avatarUrl = profile.photos?.[0]?.value;

    // Find existing user by googleId or email
    let user = await this.prisma.user.findFirst({
      where: { OR: [{ googleId }, { email }] },
    });

    if (!user) {
      // New user — create account
      user = await this.prisma.user.create({
        data: { email, googleId, displayName, avatarUrl },
      });
    } else if (!user.googleId) {
      // Existing email-only user — link Google account
      user = await this.prisma.user.update({
        where: { id: user.id },
        data: { googleId, avatarUrl },
      });
    }

    return this.buildTokenResponse(user);
  }

  async getMe(userId: string) {
    return this.prisma.user.findUniqueOrThrow({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        displayName: true,
        avatarUrl: true,
        role: true,
        authorRole: true,
        createdAt: true,
      },
    });
  }

  private buildTokenResponse(user: User) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      accessToken: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        avatarUrl: user.avatarUrl,
        role: user.role,
        authorRole: user.authorRole,
      },
    };
  }
}
