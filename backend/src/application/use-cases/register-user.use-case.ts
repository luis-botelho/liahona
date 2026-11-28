import argon2 from 'argon2';

import { RegisterUserDTO } from '../dto/register-user.dto.js';
import { PrismaUserRepository } from '../../infrastructure/repositories/prisma-user.repository.js';
import { normalizeEmail } from '../../shared/auth/session.js';
import { AppError } from '../../shared/errors/app-error.js';

export class RegisterUserUseCase {
  private readonly repository = new PrismaUserRepository();

  async execute(data: RegisterUserDTO) {
    const name = data.name?.trim();

    if (!name) {
      throw new AppError('Nome é obrigatório.', 400);
    }

    if (!data.email?.trim()) {
      throw new AppError('E-mail é obrigatório.', 400);
    }

    if (!data.password) {
      throw new AppError('Senha é obrigatória.', 400);
    }

    if (data.role !== 'WORKER' && data.role !== 'RECRUITER') {
      throw new AppError('Tipo de usuário inválido.', 400);
    }

    const email = normalizeEmail(data.email);

    try {
      const hashedPassword = await argon2.hash(data.password, {
        type: argon2.argon2id,
      });

      return await this.repository.create({
        ...data,
        name,
        email,
        password: hashedPassword,
      });
    } catch (error) {
      if (
        error instanceof Error &&
        'code' in error &&
        error.code === 'P2002'
      ) {
        throw new AppError('E-mail já cadastrado.', 409);
      }

      throw error;
    }
  }
}
