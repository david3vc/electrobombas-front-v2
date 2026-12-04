export const mantenimientoKeys = {
    all: ['mantenimientos'] as const,
    findAll: () => [...mantenimientoKeys.all, 'find-all'] as const,
    findById: (id: number) =>
        [...mantenimientoKeys.all, 'find-by-id', id] as const,
    paginatedSearch: (request: unknown) =>
        [...mantenimientoKeys.all, 'paginated-search', request] as const,
}