import { Link } from '@tanstack/react-router'
import dayjs from 'dayjs'
import { type ColumnDef } from '@tanstack/react-table'
import { Eye, Pencil, RotateCcw, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { MantenimientoResponse } from '@/features/mantenimientos/data/schema'

export const mantenimientosColumns: ColumnDef<MantenimientoResponse>[] = [
    {
        id: 'acciones',
        header: () => <span className='block text-center'>Acciones</span>,
        cell: ({ row }) => (
            <div className='flex items-center justify-center gap-1'>
                <Button
                    variant='secondary'
                    size='lg'
                    className='size-8'
                    title='Detalle'
                >
                    <Eye className='size-4' />
                </Button>
            </div>
        ),
    },
    {
        accessorKey: 'pozo.numero',
        header: 'Pozo',
    },
    {
        accessorKey: 'pozo.ubicacion.descripcion',
        header: 'Ubicación',
    },
    {
        accessorKey: 'fecha',
        header: 'Fecha',
        cell: ({ row }) => {
            const fecha = row.original.fecha

            return fecha ? dayjs(fecha).format('DD-MM-YYYY') : '—'
        },
    },
    {
        accessorKey: 'tipoMantenimiento.descripcion',
        header: 'Tipo',
    },
    {
        id: 'recordState',
        header: 'Estado',
        cell: ({ row }) => {
            const { estado } = row.original
            const badgeColor = estado ? 'bg-teal-100/30 text-teal-900 dark:text-teal-200 border-teal-200' : 'bg-neutral-300/40 border-neutral-300';
            return (
                <div className='flex space-x-2'>
                    <Badge
                        variant='outline'
                        className={cn('capitalize', badgeColor)}
                    >
                        {row.original.recordState.label}
                    </Badge>
                </div>
            )
        },
    },
]
