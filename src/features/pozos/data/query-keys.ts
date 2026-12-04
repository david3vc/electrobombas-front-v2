export const pozoKeys = {
    all: ['pozos'] as const,
    findAll: () => [...pozoKeys.all, 'find-all'] as const,
    findById: (id: number) => [...pozoKeys.all, 'find-by-id', id] as const,
    paginatedSearch: (request: unknown) =>
        [...pozoKeys.all, 'paginated-search', request] as const,
}
