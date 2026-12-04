import { useEffect, useState } from 'react'
import dayjs from 'dayjs'
import { UseFormReturn, Control } from 'react-hook-form'
import { TablaComunFilter } from '@/lib/tabla-comun-schema'
import { useTablaComunFindAllByIds } from '@/lib/use-tabla-comun'
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { EditarMantenimientoDatos, MantenimientoBaseDatos, MantenimientoResponse, NuevoMantenimientoDatos, nuevoMantenimientoSchemaDatosDefaults } from '../../data/schema'

// interface PasoDatosProps {
//     mantenimiento?: MantenimientoResponse,
//     datosForm: UseFormReturn<NuevoMantenimientoDatos>
// }

interface PasoDatosProps {
    mantenimiento?: MantenimientoResponse
    // datosForm: UseFormReturn<MantenimientoBaseDatos>
    control: Control<MantenimientoBaseDatos>
}

/**
 * Paso 2 del wizard: no tiene su propio `useForm` — usa
 * `useFormContext` para leer/escribir sobre el form que vive en
 * `nuevo/index.tsx` (`<Form {...form}>` envuelve todo el wizard).
 * Es el patrón estándar de React Hook Form para formularios
 * multi-paso: un solo form, cada paso renderiza su pedazo.
 */
export function PasoDatos({ mantenimiento, control}:PasoDatosProps) {
    const [searchFilterTipoMantenimiento] = useState<TablaComunFilter>({
        idTabla: 2,
        idFila: null,
        codigo: null,
    })

    // hooks
    const { data: tipoMantenimientoData } = useTablaComunFindAllByIds(
        searchFilterTipoMantenimiento
    );

    // useEffect(() => {
    //     if (!mantenimiento) return
    //     // console.log('mantenimiento', mantenimiento)
    //     datosForm.reset({
    //         // ...datosForm.getValues(),
    //         ...nuevoMantenimientoSchemaDatosDefaults,
    //         idPozo: mantenimiento.idPozo,
    //         idTipoMantenimiento: mantenimiento.idTipoMantenimiento ?? 0,
    //         fecha: dayjs(mantenimiento.fecha).format('YYYY-MM-DD'),
    //         horaInicio: mantenimiento.horaInicio ?? '',
    //         horaFin: mantenimiento.horaFin,
    //         observaciones: mantenimiento.observaciones,
    //         medicionMantenimientoSave: {
    //             ...nuevoMantenimientoSchemaDatosDefaults.medicionMantenimientoSave,
    //             nivelEstatico: mantenimiento.medicionMantenimiento?.nivelEstatico,
    //             profundidad: mantenimiento.medicionMantenimiento?.profundidad,
    //             cantidadTubos: mantenimiento.medicionMantenimiento?.cantidadTubos,
    //             diametroTubo: mantenimiento.medicionMantenimiento?.diametroTubo,
    //             numeroImpulsores: mantenimiento.medicionMantenimiento?.numeroImpulsores,
    //             amperaje: mantenimiento.medicionMantenimiento?.amperaje,
    //             voltaje: mantenimiento.medicionMantenimiento?.voltaje,
    //             caudalLps: mantenimiento.medicionMantenimiento?.caudalLps,
    //         }
    //     })
    // }, [mantenimiento, datosForm])

    return (
        <>
            <div className='flex flex-col gap-4'>
                <div className='grid grid-cols-2 gap-4'>
                    <FormField
                        // control={datosForm.control}
                        control={control}
                        name='idTipoMantenimiento'
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Tipo de mantenimiento</FormLabel>
                                <Select
                                    onValueChange={(value) =>
                                        field.onChange(Number(value))
                                    }
                                    value={
                                        field.value
                                            ? String(field.value)
                                            : undefined
                                    }
                                >
                                    <FormControl>
                                        <SelectTrigger className='w-full'>
                                            <SelectValue placeholder='Selecciona un tipo' />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        {tipoMantenimientoData?.map((tipo) => (
                                            <SelectItem
                                                key={tipo.id}
                                                value={String(tipo.id)}
                                            >
                                                {tipo.descripcion}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        // control={datosForm.control}
                        control={control}
                        name='fecha'
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Fecha</FormLabel>
                                <FormControl>
                                    <Input type='date' {...field} value={field.value ?? ''} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        // control={datosForm.control}
                        control={control}
                        name='horaInicio'
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Hora inicio</FormLabel>
                                <FormControl>
                                    <Input type='time' {...field} value={field.value ?? ''} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        // control={datosForm.control}
                        control={control}
                        name='horaFin'
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Hora término</FormLabel>
                                <FormControl>
                                    <Input
                                        type='time'
                                        {...field}
                                        value={field.value ?? ''}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <FormField
                    // control={datosForm.control}
                    control={control}
                    name='observaciones'
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Observaciones</FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder='Detalles del mantenimiento realizado...'
                                    className='resize-none'
                                    {...field}
                                    value={field.value ?? ''}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <div className="mt-5 flex flex-col gap-4">
                <div className='grid grid-cols-3 gap-4'>
                    <FormField
                        // // control={datosForm.control}
                        control={control}
                        name='medicionMantenimientoSave.nivelEstatico'
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Nivel Estático</FormLabel>
                                <FormControl>
                                    <Input
                                        type='number'
                                        {...field}
                                        value={field.value ?? ''}
                                        onChange={(e) => field.onChange(Number(e.target.value))}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        // control={datosForm.control}
                        control={control}
                        name='medicionMantenimientoSave.profundidad'
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Profundidad</FormLabel>
                                <FormControl>
                                    <Input
                                        type='number'
                                        {...field}
                                        value={field.value ?? ''}
                                        onChange={(e) => field.onChange(Number(e.target.value))}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        // control={datosForm.control}
                        control={control}
                        name='medicionMantenimientoSave.cantidadTubos'
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Cantidad de tubos</FormLabel>
                                <FormControl>
                                    <Input
                                        type='number'
                                        {...field}
                                        value={field.value ?? ''}
                                        onChange={(e) => field.onChange(Number(e.target.value))}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        // control={datosForm.control}
                        control={control}
                        name='medicionMantenimientoSave.diametroTubo'
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Diámetro del tubo</FormLabel>
                                <FormControl>
                                    <Input
                                        type='number'
                                        {...field}
                                        value={field.value ?? ''}
                                        onChange={(e) => field.onChange(Number(e.target.value))}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        // control={datosForm.control}
                        control={control}
                        name='medicionMantenimientoSave.numeroImpulsores'
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Número de impulsores</FormLabel>
                                <FormControl>
                                    <Input
                                        type='number'
                                        {...field}
                                        value={field.value ?? ''}
                                        onChange={(e) => field.onChange(Number(e.target.value))}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        // control={datosForm.control}
                        control={control}
                        name='medicionMantenimientoSave.amperaje'
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Amperaje</FormLabel>
                                <FormControl>
                                    <Input
                                        type='number'
                                        {...field}
                                        value={field.value ?? ''}
                                        onChange={(e) => field.onChange(Number(e.target.value))}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        // control={datosForm.control}
                        control={control}
                        name='medicionMantenimientoSave.voltaje'
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Voltaje</FormLabel>
                                <FormControl>
                                    <Input
                                        type='number'
                                        {...field}
                                        value={field.value ?? ''}
                                        onChange={(e) => field.onChange(Number(e.target.value))}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        // control={datosForm.control}
                        control={control}
                        name='medicionMantenimientoSave.caudalLps'
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Caudal</FormLabel>
                                <FormControl>
                                    <Input
                                        type='number'
                                        {...field}
                                        value={field.value ?? ''}
                                        onChange={(e) => field.onChange(Number(e.target.value))}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
            </div>
        </>
    )
}
