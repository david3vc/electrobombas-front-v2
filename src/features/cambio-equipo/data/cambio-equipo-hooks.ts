import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { cambioEquipoKeys } from './query-keys'
import { cambioEquipoService } from './cambio-equipo-service'
import { CambioEquipoRequest } from './schema'

export const useCambioEquipoFindAll = () =>
    useQuery({
        queryKey: cambioEquipoKeys.findAll(),
        queryFn: cambioEquipoService.findAll,
    })

export const useCambioEquipoFindById = (id?: number) =>
    useQuery({
        queryKey: cambioEquipoKeys.findById(Number(id)),
        queryFn: () => cambioEquipoService.findById(Number(id)),
        enabled: !!id,
    })

export const useCambioEquipoCreate = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (cambioEquipo: CambioEquipoRequest) =>
            cambioEquipoService.create(cambioEquipo),
        onSuccess: () => {
            void queryClient.invalidateQueries({
                queryKey: cambioEquipoKeys.all,
            })
            toast.success('CambioEquipo guardado correctamente.')
        },
    })
}

export const useCambioEquipoUpdate = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({
            id,
            cambioEquipo,
        }: {
            id: number
            cambioEquipo: CambioEquipoRequest
        }) => cambioEquipoService.update(id, cambioEquipo),
        onSuccess: () => {
            void queryClient.invalidateQueries({
                queryKey: cambioEquipoKeys.all,
            })
            toast.success('CambioEquipo guardado correctamente.')
        },
    })
}

export const useCambioEquipoDeleteById = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: number) => cambioEquipoService.deleteById(id),
        onSuccess: () => {
            void queryClient.invalidateQueries({
                queryKey: cambioEquipoKeys.all,
            })
            toast.success('CambioEquipo eliminado correctamente.')
        },
    })
}
