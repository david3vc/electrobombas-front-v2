import {
    type ColumnFiltersState,
    flexRender,
    getCoreRowModel,
    useReactTable,
} from '@tanstack/react-table'
import { cn } from '@/lib/utils'
import { type NavigateFn, useTableUrlState } from '@/hooks/use-table-url-state'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { DataTablePagination, DataTableToolbar } from '@/components/data-table'
import { useMantenimientoPaginatedSearch } from '../data/mantenimiento-hooks'
import { mantenimientosColumns as columns } from './columns'
import { useEffect } from 'react'
// import { usePozoPaginatedSearch } from '../data/pozo-hooks'

type MantenimientoTableProps = {
    search: Record<string, unknown>
    navigate: NavigateFn
}

// Extrae el valor del filtro "nombre" desde el estado de columnFilters de
// la tabla y arma el objeto `PozoFilter` que espera `usePozoPaginatedSearch`.
// Si migras más filtros del acordeón de búsqueda viejo (diámetro, N.E.,
// ubicación...), agrégalos aquí siguiendo el mismo patrón.
const buildFilter = (columnFilters: ColumnFiltersState) => {
    const nombre =
        (columnFilters.find((f) => f.id === 'nombre')?.value as string) ?? null

    return {
        nombre: nombre || null,
        diametro: null,
        ne: null,
        profundidad: null,
        cantidadTubos: null,
        diametroTubo: null,
        caudalLps: null,
        numeroImpulsores: null,
        idUbicacion: null,
        estado: null,
    }
}

export function MantenimientoTable({ search, navigate }: MantenimientoTableProps) {
    const {
        columnFilters,
        onColumnFiltersChange,
        pagination,
        onPaginationChange,
    } = useTableUrlState({
        search,
        navigate,
        pagination: { defaultPage: 1, defaultPageSize: 10 },
        globalFilter: { enabled: false },
        columnFilters: [
            { columnId: 'nombre', searchKey: 'nombre', type: 'string' },
        ],
    })

    const { data, isFetching } = useMantenimientoPaginatedSearch({
        page: pagination.pageIndex + 1,
        perPage: pagination.pageSize,
        filter: buildFilter(columnFilters),
    })

    useEffect(()=>{
        if(isFetching){
            console.log(data)
        }
    },[isFetching])

    // eslint-disable-next-line react-hooks/incompatible-library
    const table = useReactTable({
        data: data?.data ?? [],
        columns,
        state: { pagination, columnFilters },
        manualPagination: true,
        manualFiltering: true,
        pageCount: data?.lastPage ?? -1,
        onPaginationChange,
        onColumnFiltersChange,
        getCoreRowModel: getCoreRowModel(),
    })

    return (
        <div className={cn('flex flex-1 flex-col gap-4')}>
            <DataTableToolbar
                table={table}
                searchPlaceholder='Buscar por nombre...'
                // searchKey='nombre'
            />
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
                                                  header.column.columnDef
                                                      .header,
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
                                    Sin resultados.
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
