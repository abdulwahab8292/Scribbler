/**
 * Common Validation Schemas
 *
 * Purpose:
 * Define reusable validation rules shared across the application.
 *
 * Important Design Rule:
 * These schemas only describe what a valid value looks like.
 *
 * They should NOT decide:
 * - Whether a field is required
 * - Whether a field is optional
 * - Feature-specific business rules
 *
 * Examples:
 *
 * ✅ Good
 * phoneNumberSchema
 *   → Validates a 10-digit phone number.
 *
 * ❌ Bad
 * phoneNumberSchema.optional()
 *
 * Optionality should be decided by the schema using it.
 *
 * Example:
 *
 * signupSchema:
 *   phoneNumber: phoneNumberSchema.optional()
 *
 * phoneOtpSchema:
 *   phoneNumber: phoneNumberSchema
 *
 * Why?
 *
 * The same field can be optional in one feature
 * and required in another.
 */
import { z } from "zod";

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("Invalid email address");

export const passwordSchema = z.string().min(1, "Password is required");

export const phoneNumberSchema = z
  .string()
  .trim()
  .regex(/^[0-9]{10}$/, "Phone number must be 10 digits");

export const firstNameSchema = z
  .string()
  .trim()
  .min(1, "First name is required");

export const lastNameSchema = z
  .string()
  .trim()
  .transform((value) => (value === "" ? undefined : value));

export const otpSchema = z
  .string()
  .trim()
  .regex(/^\d{6}$/, "OTP must be 6 digits");
