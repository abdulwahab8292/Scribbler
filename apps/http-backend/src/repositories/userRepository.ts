/**
 * User Repository
 *
 * Purpose:
 * Encapsulates all database operations related to users.
 *
 * Responsibilities:
 * - Query users from the database.
 * - Create new user records.
 * - Update existing user records.
 * - Delete user records.
 * - Hide Prisma implementation details from services.
 *
 * Repositories should NOT contain:
 * - HTTP request/response handling.
 * - Password hashing.
 * - JWT generation.
 * - Authentication rules.
 * - Authorization logic.
 * - Business logic.
 *
 * Flow:
 * Service → Repository → Prisma → Database
 */

import { prisma } from "../config/prisma.js";
import { Prisma } from "@repo/db";

export async function findUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: {
      email,
    },
  });
}

export async function findUserByPhoneNumber(phoneNumber: string) {
  return prisma.user.findUnique({
    where: {
      phoneNumber,
    },
  });
}

export async function findUserByUsername(username: string) {
  return prisma.user.findUnique({
    where: {
      username,
    },
  });
}

export async function findUserById(id: string) {
  return prisma.user.findUnique({
    where: {
      id,
    },
  });
}

/**
 * Repository only persists data.
 * Validation and business rules belong
 * to the service layer.
 */

/**
 * Prisma.UserCreateInput is generated from schema.prisma.
 *
 * Why use it?
 * - Keeps repository types synchronized with the database schema.
 * - Avoids duplicating User fields in custom TypeScript types.
 * - Automatically updates after `prisma generate`.
 *
 * Repository layer speaks the language of the database,
 * therefore Prisma-generated types are preferred over
 * API-specific types such as SignupInput.
 */
export async function createUser(data: Prisma.UserCreateInput) {
  return prisma.user.create({
    data,
  });
}
