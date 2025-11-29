import { z } from 'zod'
import { addressSchema } from './address'

const cpfRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/
const phoneRegex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/

/**
 * Person Zod schema
 * Validates person (individual) registration data
 */
export const personSchema = z.object({
  cpf: z.string().regex(cpfRegex, 'CPF inválido'),
  rg: z.string().optional(),
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  birth_date: z.string().refine((date) => {
    const birthDate = new Date(date)
    const today = new Date()
    const oneYearAgo = new Date(today.setFullYear(today.getFullYear() - 1))
    return birthDate <= oneYearAgo
  }, 'Pessoa deve ter no mínimo 1 ano'),
  gender: z.enum(['male', 'female', 'other', 'not_informed']),
  email: z.string().email('E-mail inválido').optional().or(z.literal('')),
  phone: z.string().regex(phoneRegex, 'Telefone inválido').optional().or(z.literal('')),
  address: addressSchema.optional(),
  status: z.enum(['active', 'inactive']).default('active'),
})

/**
 * Person update schema - all fields optional except id
 */
export const personUpdateSchema = personSchema.partial().extend({
  id: z.string().uuid(),
})

export type PersonInput = z.infer<typeof personSchema>
export type PersonUpdateInput = z.infer<typeof personUpdateSchema>
