import { stringify } from 'qs'
import { apiClient } from '@/lib/api-client'
import {
    PaginationRequest,
    paginationResponseSchema,
} from '@/lib/pagination-schema'
import {
    type PozoFilter,
    type PozoRequest,
    type PozoResponse,
    pozoResponseSchema,
} from './schema'

const paginatedPozoResponseSchema = paginationResponseSchema(pozoResponseSchema)

const toRecordState = (estado: boolean) =>
    estado
        ? { value: true, label: 'Activo', color: 'success' }
        : { value: false, label: 'Inactivo', color: 'danger' }

export const pozoService = {
    findAll: async (): Promise<PozoResponse[]> => {
        const { data } = await apiClient.get('/api/pozo')
        return pozoResponseSchema.array().parse(
            data.map((item: Record<string, unknown>) => ({
                ...item,
                recordState: toRecordState(item.estado as boolean),
            }))
        )
    },

    findById: async (id: number): Promise<PozoResponse> => {
        const { data } = await apiClient.get(`/api/pozo/${id}`)
        return pozoResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    create: async (pozo: PozoRequest): Promise<PozoResponse> => {
        const { data } = await apiClient.post('/api/pozo', pozo)
        return pozoResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    update: async (id: number, pozo: PozoRequest): Promise<PozoResponse> => {
        const { data } = await apiClient.put(`/api/pozo/${id}`, pozo)
        return pozoResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    deleteById: async (id: number): Promise<PozoResponse> => {
        const { data } = await apiClient.delete(`/api/pozo/${id}`)
        return pozoResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    paginatedSearch: async (
        paginationRequest: PaginationRequest<PozoFilter>
    ) => {
        const paramsString = stringify(paginationRequest, { allowDots: true })
        const { data } = await apiClient.get(
            `/api/pozo/paginated-search?${paramsString}`
        )

        const parsed = paginatedPozoResponseSchema.parse({
            ...data,
            data: data.data.map((item: Record<string, unknown>) => ({
                ...item,
                recordState: toRecordState(item.estado as boolean),
            })),
        })

        return parsed
    },
}
