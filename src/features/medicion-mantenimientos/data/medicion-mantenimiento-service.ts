import { MedicionMantenimientoRequest, MedicionMantenimientoResponse, medicionMantenimientoResponseSchema } from "@/features/medicion-mantenimientos/data/schema"
import { apiClient } from "@/lib/api-client"

export const medicionMantenimientoService = {
    findAll: async (): Promise<MedicionMantenimientoResponse[]> => {
        const { data } = await apiClient.get('/api/medicionmantenimiento')
        return medicionMantenimientoResponseSchema.array().parse(
            data.map((item: Record<string, unknown>) => ({
                ...item,
            }))
        )
    },

    findById: async (id: number): Promise<MedicionMantenimientoResponse> => {
        const { data } = await apiClient.get(`/api/medicionmantenimiento/${id}`)
        return medicionMantenimientoResponseSchema.parse({
            ...data,
        })
    },

    create: async (
        medicionMantenimiento: MedicionMantenimientoRequest
    ): Promise<MedicionMantenimientoResponse> => {
        const { data } = await apiClient.post(
            '/api/medicionmantenimiento',
            medicionMantenimiento
        )
        return medicionMantenimientoResponseSchema.parse({
            ...data,
        })
    },

    update: async (
        id: number,
        medicionMantenimiento: MedicionMantenimientoRequest
    ): Promise<MedicionMantenimientoResponse> => {
        const { data } = await apiClient.put(
            `/api/medicionmantenimiento/${id}`,
            medicionMantenimiento
        )
        return medicionMantenimientoResponseSchema.parse({
            ...data,
        })
    },

    deleteById: async (id: number): Promise<MedicionMantenimientoResponse> => {
        const { data } = await apiClient.delete(`/api/medicionmantenimiento/${id}`)
        return medicionMantenimientoResponseSchema.parse({
            ...data,
        })
    },
}