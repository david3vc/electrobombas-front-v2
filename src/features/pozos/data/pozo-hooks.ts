import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { PaginationRequest } from '@/lib/pagination-schema'
import { pozoService } from './pozo-service'
import { pozoKeys } from './query-keys'
import type { PozoFilter, PozoRequest } from './schema'

export const usePozoFindAll = () =>
    useQuery({
        queryKey: pozoKeys.findAll(),
        queryFn: pozoService.findAll,
    })

export const usePozoFindById = (id?: number) =>
    useQuery({
        queryKey: pozoKeys.findById(Number(id)),
        queryFn: () => pozoService.findById(Number(id)),
        enabled: !!id,
    })

export const usePozoPaginatedSearch = (
    paginationRequest: PaginationRequest<PozoFilter>,
    options?: { enabled?: boolean }
) =>
    useQuery({
        queryKey: pozoKeys.paginatedSearch(paginationRequest),
        queryFn: () => pozoService.paginatedSearch(paginationRequest),
        enabled: options?.enabled ?? true,
    })

export const usePozoCreate = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (pozo: PozoRequest) => pozoService.create(pozo),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: pozoKeys.all })
            toast.success('Pozo guardado correctamente.')
        },
    })
}

export const usePozoUpdate = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: ({ id, pozo }: { id: number; pozo: PozoRequest }) =>
            pozoService.update(id, pozo),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: pozoKeys.all })
            toast.success('Pozo guardado correctamente.')
        },
    })
}

export const usePozoDeleteById = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id: number) => pozoService.deleteById(id),
        onSuccess: (pozo) => {
            void queryClient.invalidateQueries({ queryKey: pozoKeys.all })
            toast.success(pozo.estado ? 'Pozo restaurado correctamente.' : 'Pozo eliminado correctamente.')
        },
    })
}
