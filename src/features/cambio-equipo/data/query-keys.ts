export const cambioEquipoKeys = {
    all: ['cambio-equipo'] as const,
    findAll: () => [...cambioEquipoKeys.all, 'find-all'] as const,
    findById: (id: number) =>
        [...cambioEquipoKeys.all, 'find-by-id', id] as const,
    paginatedSearch: (request: unknown) =>
        [...cambioEquipoKeys.all, 'paginated-search', request] as const,
}