import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { trabajadoresKeys } from './query-keys'
import { trabajadoresService } from './trabajadores-service'
import { MantenimientoTrabajadorRequest } from './schema'

export const useMantenimientoTrabajadorFindAll = () =>
    useQuery({
        queryKey: trabajadoresKeys.findAll(),
        queryFn: trabajadoresService.findAll,
    })

export const useMantenimientoTrabajadorFindById = (id?: number) =>
    useQuery({
        queryKey: trabajadoresKeys.findById(Number(id)),
        queryFn: () => trabajadoresService.findById(Number(id)),
        enabled: !!id,
    })

export const useMantenimientoTrabajadorCreate = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (trabajador: MantenimientoTrabajadorRequest) =>
            trabajadoresService.create(trabajador),
        onSuccess: () => {
            void queryClient.invalidateQueries({
                queryKey: trabajadoresKeys.all,
            })
            toast.success('Trabajador guardado correctamente.')
        },
    })
}

export const useMantenimientoTrabajadorCreateList = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (trabajador: MantenimientoTrabajadorRequest[]) =>
            trabajadoresService.createList(trabajador),
        onSuccess: () => {
            void queryClient.invalidateQueries({
                queryKey: trabajadoresKeys.all,
            })
            toast.success('Trabajadores guardado correctamente.')
        },
    })
}

export const useMantenimientoTrabajadorUpdate = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({
            id,
            trabajador,
        }: {
            id: number
            trabajador: MantenimientoTrabajadorRequest
        }) => trabajadoresService.update(id, trabajador),
        onSuccess: () => {
            void queryClient.invalidateQueries({
                queryKey: trabajadoresKeys.all,
            })
            toast.success('Trabajadores guardado correctamente.')
        },
    })
}

export const useMantenimientoTrabajadorDeleteById = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: number) => trabajadoresService.deleteById(id),
        onSuccess: () => {
            void queryClient.invalidateQueries({
                queryKey: trabajadoresKeys.all,
            })
            toast.success('Trabajadores eliminado correctamente.')
        },
    })
}
