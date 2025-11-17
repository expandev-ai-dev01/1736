import { z } from 'zod';

/**
 * @summary
 * Reusable Zod validation utilities
 *
 * @module utils/zodValidation
 * @description Common Zod schema builders for consistent validation
 */

export const zString = z.string().min(1, 'stringRequired');
export const zNullableString = z.string().nullable();
export const zName = z.string().min(1, 'nameRequired').max(100, 'nameMaxLength');
export const zNullableDescription = z.string().max(500, 'descriptionMaxLength').nullable();
export const zBit = z.number().int().min(0).max(1);
export const zFK = z.number().int().positive('foreignKeyRequired');
export const zNullableFK = z.number().int().positive().nullable();
export const zDateString = z.string().datetime();
