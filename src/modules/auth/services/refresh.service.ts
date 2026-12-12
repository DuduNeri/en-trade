// import { Injectable, UnauthorizedException } from '@nestjs/common';
// import { JwtService } from '@nestjs/jwt';
// import { randomUUID } from 'crypto';
// import * as bcrypt from 'bcrypt';

// export class RefreshTokenService {
//     constructor(
//         private readonly jwtService: JwtService,
//     ) { }
//     async createRefreshToken(userId: string, exprireDays: number = 7): Promise<string> {
//         const token = await this.jwtService.sign(
//             { sub: userId, family: (randomUUID()) },
//             { expiresIn: `${exprireDays}d` }
//         )
//         const hashedToken = await bcrypt.hash(token, 10);

//         await this.,.save({
//             userId,
//             hashedToken,
//             family: token.split('.')[1], // Exemplo simplificado de family
//             expiresAt: new Date(Date.now() + exprireDays * 24 * 60 * 60 * 1000),
//         });

//         return token;

//     }
// }