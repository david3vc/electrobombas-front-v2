import { useQuery } from '@tanstack/react-query'
import { tablaComunKeys } from './query-keys'
import { TablaComunFilter } from './tabla-comun-schema'
import { tablaComunService } from './tabla-comun-service'

export const useTablaComunFindAllByIds = (filter: TablaComunFilter) =>
    useQuery({
        queryKey: tablaComunKeys.paginatedSearch(filter),
        queryFn: () => tablaComunService.findAllByIds(filter),
    })
