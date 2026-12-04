import { stringify } from 'qs'
import { z } from 'zod'
import { apiClient } from '@/lib/api-client'
import {
    PaginationRequest,
    paginationResponseSchema,
} from '@/lib/pagination-schema'
import {
    MantenimientoFilter,
    MantenimientoRequest,
    MantenimientoResponse,
    mantenimientoResponseSchema,
} from './schema'

const paginatedMantenimientoResponseSchema = paginationResponseSchema(
    mantenimientoResponseSchema
)

const toRecordState = (estado: boolean) =>
    estado
        ? { value: true, label: 'Activo', color: 'success' }
        : { value: false, label: 'Inactivo', color: 'danger' }

export const mantenimientoService = {
    findAll: async (): Promise<MantenimientoResponse[]> => {
        const { data } = await apiClient.get('/api/mantenimiento')
        return mantenimientoResponseSchema.array().parse(
            data.map((item: Record<string, unknown>) => ({
                ...item,
                recordState: toRecordState(item.estado as boolean),
            }))
        )
    },

    findById: async (id: number): Promise<MantenimientoResponse> => {
        const { data } = await apiClient.get(`/api/mantenimiento/${id}`)
        return mantenimientoResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    // Trae el mantenimiento junto con su medición, sus cambios de
    // equipo y sus trabajadores — usado por "Editar mantenimiento"
    // para no tener que pedir las 4 entidades por separado.
    findByIdCompleto: async (
        id: number
    ): Promise<MantenimientoResponse> => {
        const { data } = await apiClient.get(
            `/api/mantenimiento/completo/${id}`
        )
        return mantenimientoResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    // Análogo a createCompleto, pero para guardar los cambios de un
    // mantenimiento existente en una sola transacción del lado del
    // backend (mismo motivo que createCompleto: evitar dejar datos
    // a medio guardar si algo falla a mitad de camino).
    updateCompleto: async (
        id: number,
        mantenimiento: MantenimientoRequest
    ): Promise<MantenimientoResponse> => {
        const { data } = await apiClient.put(
            `/api/mantenimiento/completo/${id}`,
            mantenimiento
        )
        // console.log(data)
        return mantenimientoResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    create: async (
        mantenimiento: MantenimientoRequest
    ): Promise<MantenimientoResponse> => {
        const { data } = await apiClient.post(
            '/api/mantenimiento',
            mantenimiento
        )
        return mantenimientoResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    createCompleto: async (
        mantenimiento: MantenimientoRequest
    ): Promise<MantenimientoResponse> => {
        const { data } = await apiClient.post(
            '/api/mantenimiento/completo',
            mantenimiento
        )
        return mantenimientoResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    update: async (
        id: number,
        mantenimiento: MantenimientoRequest
    ): Promise<MantenimientoResponse> => {
        const { data } = await apiClient.put(
            `/api/mantenimiento/${id}`,
            mantenimiento
        )
        return mantenimientoResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    deleteById: async (id: number): Promise<MantenimientoResponse> => {
        const { data } = await apiClient.delete(`/api/mantenimiento/${id}`)
        return mantenimientoResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    paginatedSearch: async (
        paginationRequest: PaginationRequest<MantenimientoFilter>
    ) => {
        const paramsString = stringify(paginationRequest, { allowDots: true })
        const { data } = await apiClient.get(
            `/api/mantenimiento/paginated-search?${paramsString}`
        )
        console.log('RESPUESTA API:', data)

        try {
            const parsed = paginatedMantenimientoResponseSchema.parse({
                ...data,
                data: data.data.map((item: Record<string, unknown>) => ({
                    ...item,
                    recordState: toRecordState(item.estado as boolean),
                })),
            })

            console.log('RESPUESTA PARSEADA:', parsed)
            return parsed
        } catch (error) {
            console.error('ERROR ZOD:', error)

            if (error instanceof z.ZodError) {
                console.error('DETALLES:', error.issues)
            }

            throw error
        }


    },
}
