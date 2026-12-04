
import { z } from 'zod'
import { Badge } from '@/components/ui/badge'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { pozoResponseSchema } from '@/features/pozos/data/schema'

type PozoResponse = z.infer<typeof pozoResponseSchema>

interface PozoInfoProps {
    pozo: PozoResponse | null | undefined
}

function InfoItem({
    label,
    value,
}: {
    label: string
    value: string | number | null | undefined
}) {
    return (
        <div className='space-y-1'>
            <p className='text-xs text-muted-foreground'>{label}</p>
            <p className='text-sm font-medium'>
                {value ?? '—'}
            </p>
        </div>
    )
}

export function PozoInfo({ pozo }: PozoInfoProps) {
    if (!pozo) {
        console.log(pozo)
        return null
    }

    return (
        <Card>
            <CardHeader className='flex flex-row items-center justify-between space-y-0'>
                <CardTitle className='text-base'>
                    Información del pozo
                </CardTitle>

                <Badge variant={pozo.estado ? 'default' : 'secondary'}>
                    {pozo.estado ? 'Activo' : 'Inactivo'}
                </Badge>
            </CardHeader>

            <CardContent className='space-y-4'>
                {/* Información general */}
                <div className='grid grid-cols-2 gap-4 sm:grid-cols-3'>
                    <InfoItem
                        label='Número'
                        value={pozo.numero}
                    />

                    <InfoItem
                        label='Ubicación'
                        value={pozo.ubicacion?.descripcion}
                    />

                    <InfoItem
                        label='Diámetro'
                        value={pozo.diametro}
                    />

                    <InfoItem
                        label='Marca del motor'
                        value={pozo.marca}
                    />
                </div>

                <Separator />

                {/* Equipo actual */}
                <div className='space-y-3'>
                    <h4 className='text-sm font-semibold'>
                        Equipo actual
                    </h4>

                    <div className='grid grid-cols-2 gap-4 sm:grid-cols-3'>
                        <InfoItem
                            label='Potencia (HP)'
                            value={pozo.hpActual}
                        />

                        <InfoItem
                            label='Velocidad (RPM)'
                            value={pozo.rpmActual}
                        />

                        <InfoItem
                            label='Serie del motor'
                            value={pozo.serieMotorActual}
                        />

                        <InfoItem
                            label='Serie de la bomba'
                            value={pozo.serieBombaActual}
                        />
                    </div>
                </div>

                <Separator />

                {/* Último mantenimiento */}
                <div className='flex items-center justify-between gap-2'>
                    <div className='space-y-1'>
                        <h4 className='text-sm font-semibold'>
                            Último mantenimiento
                        </h4>
                        <p className='text-xs text-muted-foreground'>
                            {pozo.ultimoMantenimiento
                                ? 'Existe un registro de mantenimiento'
                                : 'Sin registros de mantenimiento'}
                        </p>
                    </div>

                    <Badge
                        variant={
                            pozo.ultimoMantenimiento
                                ? 'outline'
                                : 'secondary'
                        }
                    >
                        {pozo.ultimoMantenimiento
                            ? 'Registrado'
                            : 'Sin registros'}
                    </Badge>
                </div>
            </CardContent>
        </Card>
    )
}
