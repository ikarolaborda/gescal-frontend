import { z } from 'zod'

const cepRegex = /^\d{5}-?\d{3}$/

/**
 * Address Zod schema
 * Validates address information for people and families
 */
export const addressSchema = z.object({
  street: z.string().min(3, 'Rua deve ter no mínimo 3 caracteres'),
  number: z.string().min(1, 'Número é obrigatório'),
  complement: z.string().optional(),
  neighborhood: z.string().min(3, 'Bairro deve ter no mínimo 3 caracteres'),
  city: z.string().min(3, 'Cidade deve ter no mínimo 3 caracteres'),
  state: z.string().length(2, 'Estado deve ter 2 caracteres').toUpperCase(),
  zip_code: z.string().regex(cepRegex, 'CEP inválido'),
  country: z.string().default('BR'),
})

export type AddressInput = z.infer<typeof addressSchema>
