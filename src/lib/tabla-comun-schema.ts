import { z } from 'zod'

export interface TablaComunFilter {
    idTabla: number | null
    idFila: number | null
    codigo: string | null
}

export const tablaComunResponseSchema = z.object({
    id: z.number(),
    idTabla: z.number().nullable(),
    idFila: z.number().nullable(),
    codigo: z.string().nullable(),
    descripcion: z.string().nullable(),
})

export type TablaComunResponse = z.infer<typeof tablaComunResponseSchema>
