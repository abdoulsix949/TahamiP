import prisma from '../config/database';
import { hashPassword, comparePassword } from '../utils/bcrypt';
import { generateAccessToken, generateRefreshToken } from '../utils/jwt';

interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

interface LoginData {
  email: string;
  password: string;
}

export class AuthService {
  async register(data: RegisterData) {
    const existingCoach = await prisma.coach.findUnique({
      where: { email: data.email },
    });

    if (existingCoach) {
      throw new Error('Un compte avec cet email existe déjà');
    }

    const hashedPassword = await hashPassword(data.password);

    const coach = await prisma.coach.create({
      data: {
        email: data.email,
        password: hashedPassword,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        status: 'PENDING',
        onboardingStep: 0,
      },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        status: true,
        onboardingStep: true,
        createdAt: true,
      },
    });

    const accessToken = generateAccessToken({
      id: coach.id,
      email: coach.email,
      status: coach.status,
    });

    const refreshToken = generateRefreshToken({
      id: coach.id,
      email: coach.email,
      status: coach.status,
    });

    return {
      coach,
      accessToken,
      refreshToken,
    };
  }

  async login(data: LoginData) {
    const coach = await prisma.coach.findUnique({
      where: { email: data.email },
    });

    if (!coach) {
      throw new Error('Email ou mot de passe incorrect');
    }

    const isPasswordValid = await comparePassword(data.password, coach.password);

    if (!isPasswordValid) {
      throw new Error('Email ou mot de passe incorrect');
    }

    const accessToken = generateAccessToken({
      id: coach.id,
      email: coach.email,
      status: coach.status,
    });

    const refreshToken = generateRefreshToken({
      id: coach.id,
      email: coach.email,
      status: coach.status,
    });

    const { password, ...coachWithoutPassword } = coach;

    return {
      coach: coachWithoutPassword,
      accessToken,
      refreshToken,
    };
  }

  async getProfile(coachId: string) {
    const coach = await prisma.coach.findUnique({
      where: { id: coachId },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        phone: true,
        photo: true,
        country: true,
        city: true,
        languages: true,
        title: true,
        bio: true,
        yearsOfExperience: true,
        specialties: true,
        status: true,
        onboardingStep: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!coach) {
      throw new Error('Coach non trouvé');
    }

    return coach;
  }
}
