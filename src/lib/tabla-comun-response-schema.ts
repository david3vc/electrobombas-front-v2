import { z } from 'zod'

export const tablaComunResponseSchema = z.object({
    id: z.number(),
    idTabla: z.number(),
    idFila: z.number(),
    codigo: z.string().nullable(),
    descripcion: z.string().nullable(),
})
