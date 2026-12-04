import { stringify } from 'qs'
import { apiClient } from './api-client'
import { tablaComunResponseSchema } from './tabla-comun-response-schema'
import { TablaComunFilter, TablaComunResponse } from './tabla-comun-schema'

export const tablaComunService = {
    findAllByIds: async (
        filter: TablaComunFilter
    ): Promise<TablaComunResponse[]> => {
        const paramsString: string = stringify(filter, { allowDots: true })
        const { data } = await apiClient.get<TablaComunResponse[]>(
            `/api/tablacomun/find-all-by-ids?${paramsString}`
        )
        return tablaComunResponseSchema.array().parse(
            data.map((item: Record<string, unknown>) => ({
                ...item,
            }))
        )
    },
}
