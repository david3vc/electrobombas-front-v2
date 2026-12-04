export const trabajadoresKeys = {
    all: ['mantenimiento-trabajadores'] as const,
    findAll: () => [...trabajadoresKeys.all, 'find-all'] as const,
    findById: (id: number) =>
        [...trabajadoresKeys.all, 'find-by-id', id] as const,
    paginatedSearch: (request: unknown) =>
        [...trabajadoresKeys.all, 'paginated-search', request] as const,
}