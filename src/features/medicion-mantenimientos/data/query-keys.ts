export const medicionMantenimientoKeys = {
    all: ['medicion-mantenimientos'] as const,
    findAll: () => [...medicionMantenimientoKeys.all, 'find-all'] as const,
    findById: (id: number) =>
        [...medicionMantenimientoKeys.all, 'find-by-id', id] as const,
    paginatedSearch: (request: unknown) =>
        [...medicionMantenimientoKeys.all, 'paginated-search', request] as const,
}
