import { Role } from '../../../generated/prisma/client';

export class AuthResponseDto {
  accesToken: string;

  refreshToken: string;

  user: {
    id: string;
    email: string;
    firstName: string;
    lastname: string;
    role: Role;
  };
}
