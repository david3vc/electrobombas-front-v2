import z from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import { Pozos } from '@/features/pozos'

const pozosSearchSchema = z.object({
    page: z.number().optional().catch(1),
    pageSize: z.number().optional().catch(10),
    nombre: z.string().optional().catch(''),
})

export const Route = createFileRoute('/_authenticated/pozos/')({
    validateSearch: pozosSearchSchema,
    component: Pozos,
})
