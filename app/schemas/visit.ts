import { z } from 'zod'

/**
 * Visit Zod schema
 * Validates visit (home visit or assessment) data
 */
export const visitSchema = z.object({
  person_id: z.string().uuid('ID da pessoa inválido'),
  family_id: z.string().uuid('ID da família inválido').optional(),
  social_worker_id: z.string().uuid('ID do assistente social inválido'),
  scheduled_at: z.string().refine((date) => {
    const scheduledDate = new Date(date)
    const now = new Date()
    // For new visits, scheduled_at should be in the future
    return scheduledDate > now
  }, 'Data da visita deve estar no futuro'),
  visit_type: z.enum(['initial', 'follow_up', 'emergency']),
  status: z.enum(['scheduled', 'completed', 'cancelled']).default('scheduled'),
  notes: z.string().optional(),
})

/**
 * Visit completion schema - requires notes
 */
export const visitCompletionSchema = z.object({
  id: z.string().uuid(),
  status: z.literal('completed'),
  completed_at: z.string(),
  notes: z.string().min(10, 'Observações devem ter no mínimo 10 caracteres'),
})

/**
 * Visit attachment schema
 */
export const visitAttachmentSchema = z.object({
  visit_id: z.string().uuid('ID da visita inválido'),
  file_name: z.string().min(1, 'Nome do arquivo é obrigatório'),
  file_type: z.string().min(1, 'Tipo do arquivo é obrigatório'),
  file_size: z.number().max(10 * 1024 * 1024, 'Arquivo deve ter no máximo 10MB'),
  file_url: z.string().url('URL do arquivo inválida'),
})

/**
 * Visit update schema - all fields optional except id
 */
export const visitUpdateSchema = visitSchema.partial().extend({
  id: z.string().uuid(),
})

export type VisitInput = z.infer<typeof visitSchema>
export type VisitCompletionInput = z.infer<typeof visitCompletionSchema>
export type VisitAttachmentInput = z.infer<typeof visitAttachmentSchema>
export type VisitUpdateInput = z.infer<typeof visitUpdateSchema>
