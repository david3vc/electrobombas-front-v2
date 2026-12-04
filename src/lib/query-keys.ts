export const tablaComunKeys = {
    all: ['tabla-comun'] as const,
    findAll: () => [...tablaComunKeys.all, 'find-all'] as const,
    findById: (id: number) =>
        [...tablaComunKeys.all, 'find-by-id', id] as const,
    paginatedSearch: (request: unknown) =>
        [...tablaComunKeys.all, 'paginated-search', request] as const,
}
