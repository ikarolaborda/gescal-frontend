import { z } from 'zod'

/**
 * Enrollment Zod schema
 * Validates benefit enrollment data
 */
export const enrollmentSchema = z
  .object({
    benefit_id: z.string().uuid('ID do benefício inválido'),
    enrollee_id: z.string().uuid('ID do inscrito inválido'),
    enrollee_type: z.enum(['person', 'family']),
    status: z
      .enum(['pending', 'approved', 'active', 'cancelled', 'completed', 'denied'])
      .default('pending'),
    start_date: z.string().optional(),
    end_date: z.string().optional(),
    approval_reason: z.string().optional(),
    denial_reason: z.string().optional(),
  })
  .refine(
    (data) => {
      // If approved or active, start_date is required
      if (['approved', 'active'].includes(data.status) && !data.start_date) {
        return false
      }
      return true
    },
    {
      message: 'Data de início é obrigatória para status aprovado ou ativo',
      path: ['start_date'],
    }
  )
  .refine(
    (data) => {
      // If approved, approval_reason is required
      if (data.status === 'approved' && !data.approval_reason) {
        return false
      }
      return true
    },
    {
      message: 'Motivo de aprovação é obrigatório',
      path: ['approval_reason'],
    }
  )
  .refine(
    (data) => {
      // If denied, denial_reason is required
      if (data.status === 'denied' && !data.denial_reason) {
        return false
      }
      return true
    },
    {
      message: 'Motivo de negação é obrigatório',
      path: ['denial_reason'],
    }
  )
  .refine(
    (data) => {
      // If cancelled or completed, end_date is required
      if (['cancelled', 'completed'].includes(data.status) && !data.end_date) {
        return false
      }
      return true
    },
    {
      message: 'Data de término é obrigatória para status cancelado ou concluído',
      path: ['end_date'],
    }
  )

/**
 * Enrollment update schema - all fields optional except id
 */
export const enrollmentUpdateSchema = enrollmentSchema.partial().extend({
  id: z.string().uuid(),
})

export type EnrollmentInput = z.infer<typeof enrollmentSchema>
export type EnrollmentUpdateInput = z.infer<typeof enrollmentUpdateSchema>
