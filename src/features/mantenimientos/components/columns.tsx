import { Link } from '@tanstack/react-router'
import dayjs from 'dayjs'
import { type ColumnDef } from '@tanstack/react-table'
import { Eye, Pencil, RotateCcw, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MantenimientoResponse } from '../data/schema'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import { MantenimientoDeleteDialog } from './mantenimiento-delete-dialog'

function MantenimientoRowActions({ mantenimiento }: { mantenimiento: MantenimientoResponse }) {
    const [deleteOpen, setDeleteOpen] = useState(false)

    return (
        <div className='flex items-center justify-center gap-1'>
            <Button
                variant='ghost'
                size='icon'
                className='size-8'
                title={mantenimiento.estado ? 'Eliminar' : 'Restaurar'}
                onClick={() => setDeleteOpen(true)}
            >
                {mantenimiento.estado ? (
                    <Trash2 className='size-4 text-destructive' />
                ) : (
                    <RotateCcw className='size-4' />
                )}
            </Button>
            <Button variant='ghost' size='icon' className='size-8' asChild>
                <Link
                    to='/mantenimientos/editar/$id'
                    params={{ id: String(mantenimiento.id) }}
                    title='Editar'
                >
                    <Pencil className='size-4' />
                </Link>
            </Button>
            <Button variant='ghost' size='icon' className='size-8' asChild>
                <Link
                    to='/mantenimientos/detalle/$id'
                    params={{ id: String(mantenimiento.id) }}
                    title='Detalle'
                >
                    <Eye className='size-4' />
                </Link>
            </Button>

            <MantenimientoDeleteDialog
                mantenimiento={mantenimiento}
                open={deleteOpen}
                onOpenChange={setDeleteOpen}
            />
        </div>
    )
}

export const mantenimientosColumns: ColumnDef<MantenimientoResponse>[] = [
    {
        // id: 'acciones',
        // header: () => <span className='block text-center'>Acciones</span>,
        // cell: ({ row }) => (
        //     <div className='flex items-center justify-center gap-1'>
        //         <Button
        //             variant='ghost'
        //             size='icon'
        //             className='size-8'
        //             title={row.original.estado ? 'Eliminar' : 'Restaurar'}
        //         >
        //             {row.original.estado ? (
        //                 <Trash2 className='size-4 text-destructive' />
        //             ) : (
        //                 <RotateCcw className='size-4' />
        //             )}
        //         </Button>
        //         <Button variant='ghost' size='icon' className='size-8' asChild>
        //             <Link
        //                 to='/mantenimientos/editar/$id'
        //                 params={{ id: String(row.original.id) }}
        //                 title='Editar'
        //             >
        //                 <Pencil className='size-4' />
        //             </Link>
        //         </Button>
        //         <Button
        //             variant='ghost'
        //             size='icon'
        //             className='size-8'
        //             title='Detalle'
        //         >
        //             <Link
        //                 to='/mantenimientos/detalle/$id'
        //                 params={{ id: String(row.original.id) }}
        //                 title='Detalle'
        //             >
        //                 <Eye className='size-4' />
        //             </Link>
        //         </Button>
        //     </div>
        // ),
        id: 'acciones',
        header: () => <span className='block text-center'>Acciones</span>,
        cell: ({ row }) => <MantenimientoRowActions mantenimiento={row.original} />,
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
