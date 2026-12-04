import { useState } from 'react'
import {
    type PaginationState,
    flexRender,
    getCoreRowModel,
    useReactTable,
} from '@tanstack/react-table'
import { cn } from '@/lib/utils'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { DataTablePagination } from '@/components/data-table'
import { useMantenimientoPaginatedSearch } from '@/features/mantenimientos/data/mantenimiento-hooks'
import { mantenimientosColumns as columns } from '@/features/pozos/detalle/components/columns'

interface MantenimientoHistorialTableProps {
    idPozo: number
}

/**
 * Historial de mantenimientos de UN pozo, embebido en la página de
 * detalle. A diferencia de `MantenimientoTable` (el listado
 * principal de /mantenimientos), esta versión:
 * - NO usa `useTableUrlState` — la paginación es estado local, no
 *   se sincroniza con la URL. No tiene sentido acá porque esta
 *   tabla vive dentro de la ruta del pozo (`/pozos/detalle/$id`),
 *   no es una página propia.
 * - NO tiene buscador (`DataTableToolbar` sin `searchKey` no lo
 *   muestra) — ya está filtrada por `idPozo`, no hace falta buscar
 *   nada más ahí.
 */
export function MantenimientoHistorialTable({
    idPozo,
}: MantenimientoHistorialTableProps) {
    const [pagination, setPagination] = useState<PaginationState>({
        pageIndex: 0,
        pageSize: 10,
    })

    const { data, isFetching } = useMantenimientoPaginatedSearch({
        page: pagination.pageIndex + 1,
        perPage: pagination.pageSize,
        filter: {
            idPozo,
            fecha: null,
            horaInicio: null,
            horaFin: null,
            idTipoMantenimiento: null,
            observaciones: null,
            estado: null,
        },
    })

    // eslint-disable-next-line react-hooks/incompatible-library
    const table = useReactTable({
        data: data?.data ?? [],
        columns,
        state: { pagination },
        manualPagination: true,
        pageCount: data?.lastPage ?? -1,
        onPaginationChange: setPagination,
        getCoreRowModel: getCoreRowModel(),
    })

    return (
        <div className={cn('flex flex-1 flex-col gap-4')}>
            <div className='overflow-hidden rounded-md border'>
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <TableHead key={header.id}>
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(
                                                  header.column.columnDef.header,
                                                  header.getContext()
                                              )}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {isFetching ? (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className='h-24 text-center'
                                >
                                    Cargando...
                                </TableCell>
                            </TableRow>
                        ) : table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow key={row.id}>
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className='h-24 text-center'
                                >
                                    Este pozo no tiene mantenimientos registrados.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <DataTablePagination table={table} className='mt-auto' />
        </div>
    )
}
