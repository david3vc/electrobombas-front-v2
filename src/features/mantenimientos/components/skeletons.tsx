import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { TableCell, TableRow } from '@/components/ui/table'

export function TableSkeletonRows({ columns, rows }: { columns: number; rows: number }) {
    return (
        <>
            {Array.from({ length: rows }, (_, row) => (
                <TableRow key={row}>
                    {Array.from({ length: columns }, (_, column) => (
                        <TableCell key={column}>
                            <Skeleton className='h-6 w-full' />
                        </TableCell>
                    ))}
                </TableRow>
            ))}
        </>
    )
}

export function CardSkeleton({ lines = 6 }: { lines?: number }) {
    return (
        <Card>
            <CardHeader>
                <Skeleton className='h-5 w-32' />
            </CardHeader>
            <CardContent className='space-y-4'>
                {Array.from({ length: lines }, (_, i) => (
                    <Skeleton key={i} className='h-5 w-full' />
                ))}
            </CardContent>
        </Card>
    )
}

export function DetalleSkeleton() {
    return (
        <div className='space-y-5' aria-busy='true'>
            <div className='space-y-3'>
                <Skeleton className='h-4 w-56 max-w-full' />
                <Skeleton className='h-8 w-96 max-w-full' />
            </div>
            <Card>
                <CardContent className='grid gap-5 p-5 sm:grid-cols-2 lg:grid-cols-4'>
                    {Array.from({ length: 4 }, (_, i) => (
                        <Skeleton key={i} className='h-5 w-full' />
                    ))}
                </CardContent>
            </Card>
            <div className='grid gap-5 lg:grid-cols-3'>
                <CardSkeleton lines={8} />
                <CardSkeleton lines={8} />
                <CardSkeleton lines={4} />
            </div>
            <CardSkeleton lines={2} />
        </div>
    )
}

export function EditarSkeleton() {
    return (
        <div className='flex flex-col gap-6 lg:flex-row' aria-busy='true'>
            <div className='space-y-3 lg:w-56'>
                {Array.from({ length: 4 }, (_, i) => (
                    <Skeleton key={i} className='h-10 w-full' />
                ))}
            </div>
            <div className='flex-1'>
                <CardSkeleton lines={7} />
            </div>
        </div>
    )
}
