import { z } from 'zod'

export const recordStateSchema = z.object({
    value: z.boolean(),
    label: z.string(),
    color: z.string(),
})
