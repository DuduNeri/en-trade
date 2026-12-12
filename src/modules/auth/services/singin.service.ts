import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from '../../user/entities/user.entity';
import { UserService } from '../../user/user.service';
import { SignInDto } from '../dtos/singin.dto';

@Injectable()
export class SignInService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) { }

  async signIn(
    data: SignInDto,
  ): Promise<{ token: string; user: Partial<User> }> {
    const user = await this.userService.findByEmail(data.email);

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isPasswordValid = await this.userService.comparePassword(
      data.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const token = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
      role: user.role
    });


    const plainUser = user.toJSON ? user.toJSON() : { ...user };
    const { password: _, ...userWithoutPassword } = plainUser;

    return { token, user: userWithoutPassword };
  }
}
