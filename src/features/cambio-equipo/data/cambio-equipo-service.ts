import { apiClient } from '@/lib/api-client'
import { CambioEquipoRequest, CambioEquipoResponse, cambioEquipoResponseSchema } from './schema'

const toRecordState = (estado: boolean) =>
    estado
        ? { value: true, label: 'Activo', color: 'success' }
        : { value: false, label: 'Inactivo', color: 'danger' }

export const cambioEquipoService = {
    findAll: async (): Promise<CambioEquipoResponse[]> => {
        const { data } = await apiClient.get('/api/cambioequipo')
        return cambioEquipoResponseSchema.array().parse(
            data.map((item: Record<string, unknown>) => ({
                ...item,
                recordState: toRecordState(item.estado as boolean),
            }))
        )
    },

    findById: async (id: number): Promise<CambioEquipoResponse> => {
        const { data } = await apiClient.get(`/api/cambioequipo/${id}`)
        return cambioEquipoResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    create: async (
        cambioEquipo: CambioEquipoRequest
    ): Promise<CambioEquipoResponse> => {
        const { data } = await apiClient.post(
            '/api/cambioequipo',
            cambioEquipo
        )
        return cambioEquipoResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    update: async (
        id: number,
        cambioEquipo: CambioEquipoRequest
    ): Promise<CambioEquipoResponse> => {
        const { data } = await apiClient.put(
            `/api/cambioequipo/${id}`,
            cambioEquipo
        )
        return cambioEquipoResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    deleteById: async (id: number): Promise<CambioEquipoResponse> => {
        const { data } = await apiClient.delete(`/api/cambioequipo/${id}`)
        return cambioEquipoResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },
}
