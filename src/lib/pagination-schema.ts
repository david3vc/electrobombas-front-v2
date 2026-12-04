import { z } from 'zod'
import { recordStateSchema } from './record-state-schema'

export type RecordState = z.infer<typeof recordStateSchema>

export const paginationResponseSchema = <T extends z.ZodTypeAny>(
    itemSchema: T
) =>
    z.object({
        from: z.number(),
        to: z.number(),
        perPage: z.number(),
        currentPage: z.number(),
        lastPage: z.number(),
        total: z.number(),
        data: z.array(itemSchema),
    })

export interface PaginationRequest<TFilter> {
    page: number
    perPage: number
    filter?: TFilter
}
