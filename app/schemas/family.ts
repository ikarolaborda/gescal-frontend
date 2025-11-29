import { z } from 'zod'
import { addressSchema } from './address'

/**
 * Family Zod schema
 * Validates family (household) registration data
 */
export const familySchema = z.object({
  address: addressSchema.optional(),
  total_income: z.number().min(0, 'Renda total deve ser maior ou igual a zero').default(0),
  status: z.enum(['active', 'inactive']).default('active'),
  head_of_household_id: z.string().uuid('ID do chefe de família inválido'),
})

/**
 * Family member relationship schema
 */
export const familyMemberSchema = z.object({
  person_id: z.string().uuid('ID da pessoa inválido'),
  family_id: z.string().uuid('ID da família inválido'),
  relationship_type: z.enum(['head', 'spouse', 'child', 'parent', 'sibling', 'other']),
  income: z.number().min(0, 'Renda deve ser maior ou igual a zero').default(0),
})

/**
 * Family update schema - all fields optional except id
 */
export const familyUpdateSchema = familySchema.partial().extend({
  id: z.string().uuid(),
})

export type FamilyInput = z.infer<typeof familySchema>
export type FamilyMemberInput = z.infer<typeof familyMemberSchema>
export type FamilyUpdateInput = z.infer<typeof familyUpdateSchema>
