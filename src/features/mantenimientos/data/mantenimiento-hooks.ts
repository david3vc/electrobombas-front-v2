import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { PaginationRequest } from '@/lib/pagination-schema'
import { mantenimientoService } from './mantenimiento-service'
import { mantenimientoKeys } from './query-keys'
import { MantenimientoFilter, MantenimientoRequest } from './schema'

export const useMantenimientoFindAll = () =>
    useQuery({
        queryKey: mantenimientoKeys.findAll(),
        queryFn: mantenimientoService.findAll,
    })

export const useMantenimientoFindById = (id?: number) =>
    useQuery({
        queryKey: mantenimientoKeys.findById(Number(id)),
        queryFn: () => mantenimientoService.findById(Number(id)),
        enabled: !!id,
    })

export const useMantenimientoFindByIdCompleto = (id?: number) =>
    useQuery({
        queryKey: mantenimientoKeys.findById(Number(id)),
        queryFn: () => mantenimientoService.findByIdCompleto(Number(id)),
        enabled: !!id,
    })

export const useMantenimientoPaginatedSearch = (
    paginationRequest: PaginationRequest<MantenimientoFilter>
) =>
    useQuery({
        queryKey: mantenimientoKeys.paginatedSearch(paginationRequest),
        queryFn: () => mantenimientoService.paginatedSearch(paginationRequest),
    })

export const useMantenimientoCreate = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (mantenimiento: MantenimientoRequest) =>
            mantenimientoService.create(mantenimiento),
        onSuccess: () => {
            void queryClient.invalidateQueries({
                queryKey: mantenimientoKeys.all,
            })
            toast.success('Mantenimiento guardado correctamente.')
        },
    })
}

export const useMantenimientoCreateCompleto = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: (mantenimiento: MantenimientoRequest) =>
            mantenimientoService.createCompleto(mantenimiento),
        onSuccess: () => {
            void queryClient.invalidateQueries({
                queryKey: mantenimientoKeys.all,
            })
            // toast.success('Mantenimiento guardado correctamente.')
            navigate({ to: '/mantenimientos' })
        },
    })
}

export const useMantenimientoUpdate = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({
            id,
            mantenimiento,
        }: {
            id: number
            mantenimiento: MantenimientoRequest
        }) => mantenimientoService.update(id, mantenimiento),
        onSuccess: () => {
            void queryClient.invalidateQueries({
                queryKey: mantenimientoKeys.all,
            })
            toast.success('Mantenimiento guardado correctamente.')
        },
    })
}

export const useMantenimientoUpdateCompleto = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: ({
            id,
            mantenimiento,
        }: {
            id: number
            mantenimiento: MantenimientoRequest
        }) => mantenimientoService.updateCompleto(id, mantenimiento),
        onSuccess: () => {
            void queryClient.invalidateQueries({
                queryKey: mantenimientoKeys.all,
            })
            navigate({ to: '/mantenimientos' })
        },
    })
}

export const useMantenimientoDeleteById = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: number) => mantenimientoService.deleteById(id),
        onSuccess: (mantenimiento) => {
            void queryClient.invalidateQueries({
                queryKey: mantenimientoKeys.all,
            })
            toast.success(mantenimiento.estado ? 'Mantenimiento restaurado correctamente.' : 'Mantenimiento eliminado correctamente.')
        },
    })
}
