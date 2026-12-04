import { Link } from '@tanstack/react-router'
import { type ColumnDef } from '@tanstack/react-table'
import { Eye, Pencil, RotateCcw, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { type PozoResponse } from './schema'

export const pozosColumns: ColumnDef<PozoResponse>[] = [
    {
        id: 'acciones',
        header: () => <span className='block text-center'>Acciones</span>,
        cell: ({ row }) => (
            <div className='flex items-center justify-center gap-1'>
                <Button
                    variant='ghost'
                    size='icon'
                    className='size-8'
                    title={row.original.estado ? 'Eliminar' : 'Restaurar'}
                >
                    {row.original.estado ? (
                        <Trash2 className='size-4 text-destructive' />
                    ) : (
                        <RotateCcw className='size-4' />
                    )}
                </Button>
                <Button variant='ghost' size='icon' className='size-8' asChild>
                    <Link
                        to='/pozos/editar/$id'
                        params={{ id: String(row.original.id) }}
                        title='Editar'
                    >
                        <Pencil className='size-4' />
                    </Link>
                </Button>
                <Button
                    variant='ghost'
                    size='icon'
                    className='size-8'
                    title='Detalle'
                >
                    <Link
                        to='/pozos/detalle/$id'
                        params={{ id: String(row.original.id) }}
                        title='Editar'
                    >
                        <Eye className='size-4' />

                    </Link>
                </Button>
            </div>
        ),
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
        accessorKey: 'ne',
        header: 'N.E.',
    },
    {
        id: 'recordState',
        header: 'Estado',
        cell: ({ row }) => (
            <Badge
                variant={
                    row.original.recordState?.value ? 'default' : 'destructive'
                }
            >
                {row.original.recordState?.label}
            </Badge>
        ),
    },
]
