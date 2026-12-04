import { z } from 'zod'
import { apiClient } from '@/lib/api-client'
import { MantenimientoTrabajadorRequest, MantenimientoTrabajadorResponse, mantenimientoTrabajadorResponseSchema } from './schema'

const toRecordState = (estado: boolean) =>
    estado
        ? { value: true, label: 'Activo', color: 'success' }
        : { value: false, label: 'Inactivo', color: 'danger' }

export const trabajadoresService = {
    findAll: async (): Promise<MantenimientoTrabajadorResponse[]> => {
        const { data } = await apiClient.get('/api/mantenimientotrabajador')
        return mantenimientoTrabajadorResponseSchema.array().parse(
            data.map((item: Record<string, unknown>) => ({
                ...item,
                recordState: toRecordState(item.estado as boolean),
            }))
        )
    },

    findById: async (id: number): Promise<MantenimientoTrabajadorResponse> => {
        const { data } = await apiClient.get(`/api/mantenimientotrabajador/${id}`)
        return mantenimientoTrabajadorResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    create: async (
        trabajador: MantenimientoTrabajadorRequest
    ): Promise<MantenimientoTrabajadorResponse> => {
        const { data } = await apiClient.post(
            '/api/mantenimientotrabajador',
            trabajador
        )
        return mantenimientoTrabajadorResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    createList: async (
        trabajador: MantenimientoTrabajadorRequest[]
    ): Promise<MantenimientoTrabajadorResponse[]> => {
        const { data } = await apiClient.post<MantenimientoTrabajadorResponse[]>(
            '/api/mantenimientotrabajador/list',
            trabajador
        )
        return z.array(mantenimientoTrabajadorResponseSchema).parse(
            data.map((item) => ({
                ...item,
                recordState: toRecordState(item.estado),
            }))
        )
    },

    update: async (
        id: number,
        trabajador: MantenimientoTrabajadorRequest
    ): Promise<MantenimientoTrabajadorResponse> => {
        const { data } = await apiClient.put(
            `/api/mantenimientotrabajador/${id}`,
            trabajador
        )
        return mantenimientoTrabajadorResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },

    deleteById: async (id: number): Promise<MantenimientoTrabajadorResponse> => {
        const { data } = await apiClient.delete(`/api/mantenimientotrabajador/${id}`)
        return mantenimientoTrabajadorResponseSchema.parse({
            ...data,
            recordState: toRecordState(data.estado),
        })
    },
}
