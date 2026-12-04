import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { medicionMantenimientoService } from './medicion-mantenimiento-service'
import { MedicionMantenimientoRequest } from '@/features/medicion-mantenimientos/data/schema'
import { medicionMantenimientoKeys } from './query-keys'

export const useMedicionMantenimientoFindAll = () =>
    useQuery({
        queryKey: medicionMantenimientoKeys.findAll(),
        queryFn: medicionMantenimientoService.findAll,
    })

export const useMedicionMantenimientoFindById = (id?: number) =>
    useQuery({
        queryKey: medicionMantenimientoKeys.findById(Number(id)),
        queryFn: () => medicionMantenimientoService.findById(Number(id)),
        enabled: !!id,
    })

export const useMedicionMantenimientoCreate = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (mantenimiento: MedicionMantenimientoRequest) =>
            medicionMantenimientoService.create(mantenimiento),
        onSuccess: () => {
            void queryClient.invalidateQueries({
                queryKey: medicionMantenimientoKeys.all,
            })
            toast.success('MedicionMantenimiento guardado correctamente.')
        },
    })
}

export const useMedicionMantenimientoUpdate = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({
            id,
            mantenimiento,
        }: {
            id: number
            mantenimiento: MedicionMantenimientoRequest
        }) => medicionMantenimientoService.update(id, mantenimiento),
        onSuccess: () => {
            void queryClient.invalidateQueries({
                queryKey: medicionMantenimientoKeys.all,
            })
            toast.success('MedicionMantenimiento guardado correctamente.')
        },
    })
}

export const useMedicionMantenimientoDeleteById = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: number) => medicionMantenimientoService.deleteById(id),
        onSuccess: () => {
            void queryClient.invalidateQueries({
                queryKey: medicionMantenimientoKeys.all,
            })
            toast.success('MedicionMantenimiento eliminado correctamente.')
        },
    })
}
