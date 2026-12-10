import { Link } from '@tanstack/react-router'
import { type ColumnDef } from '@tanstack/react-table'
import { Eye, Pencil, RotateCcw, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { type PozoResponse } from './schema'
import { cn } from '@/lib/utils'
import { PozoDeleteDialog } from '../components/pozo-delete-dialog'
import { useState } from 'react'

function PozoRowActions({ pozo }: { pozo: PozoResponse }) {
    const [deleteOpen, setDeleteOpen] = useState(false)

    return (
        <div className='flex items-center justify-center gap-1'>
            <Button
                variant='ghost'
                size='icon'
                className='size-8'
                title={pozo.estado ? 'Eliminar' : 'Restaurar'}
                onClick={() => setDeleteOpen(true)}
            >
                {pozo.estado ? (
                    <Trash2 className='size-4 text-destructive' />
                ) : (
                    <RotateCcw className='size-4' />
                )}
            </Button>
            <Button variant='ghost' size='icon' className='size-8' asChild>
                <Link
                    to='/pozos/editar/$id'
                    params={{ id: String(pozo.id) }}
                    title='Editar'
                >
                    <Pencil className='size-4' />
                </Link>
            </Button>
            <Button variant='ghost' size='icon' className='size-8' asChild>
                <Link
                    to='/pozos/detalle/$id'
                    params={{ id: String(pozo.id) }}
                    title='Detalle'
                >
                    <Eye className='size-4' />
                </Link>
            </Button>

            <PozoDeleteDialog
                pozo={pozo}
                open={deleteOpen}
                onOpenChange={setDeleteOpen}
            />
        </div>
    )
}

export const pozosColumns: ColumnDef<PozoResponse>[] = [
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
        //                 to='/pozos/editar/$id'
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
        //                 to='/pozos/detalle/$id'
        //                 params={{ id: String(row.original.id) }}
        //                 title='Editar'
        //             >
        //                 <Eye className='size-4' />

        //             </Link>
        //         </Button>
        //     </div>
        // ),
        id: 'acciones',
        header: () => <span className='block text-center'>Acciones</span>,
        cell: ({ row }) => <PozoRowActions pozo={row.original} />,
    },
    {
        accessorKey: 'numero',
        header: 'Nombre',
    },
    {
        accessorKey: 'ubicacion.descripcion',
        header: 'Ubicación',
    },
    {
        accessorKey: 'diametro',
        header: 'Diámetro',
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
                        {row.original.recordState?.label}
                    </Badge>
                </div>
            )
        },
    },
]
