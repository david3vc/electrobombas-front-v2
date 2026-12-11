
import { useEffect, useState } from 'react'
// import { zodResolver } from '@hookform/resolvers/zod'
import { UseFormSetValue, UseFormWatch, Control } from 'react-hook-form'
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { usePozoFindById } from '@/features/pozos/data/pozo-hooks'
import { Textarea } from '@/components/ui/textarea'
// import { MantenimientoEquipo, mantenimientoEquipoSchema } from '@/features/cambio-equipo/data/schema'
// import { useCambioEquipoCreate } from '@/features/cambio-equipo/data/cambio-equipo-hooks'
import { MantenimientoBaseDatos, MantenimientoResponse } from '../../data/schema'
import { useTablaComunFindAllByIds } from '@/lib/use-tabla-comun'
import { TablaComunFilter } from '@/lib/tabla-comun-schema'
import { CODIGO_TIPO_EQUIPO_BOMBA, CODIGO_TIPO_EQUIPO_MOTOR } from '@/lib/constants'

interface PasoEquipoProps {
    pozoId: number | null,
    // datosForm: UseFormReturn<any>,
    control: Control<MantenimientoBaseDatos>
    watch: UseFormWatch<MantenimientoBaseDatos>
    setValue: UseFormSetValue<MantenimientoBaseDatos>
    setIdCambioEquipo?: (tipo: 'motor' | 'bomba', id: number) => void
    mantenimiento?: MantenimientoResponse,
}

/**
 * Paso 4 del wizard: "¿se cambió el motor y/o la bomba?". Cada
 * sección tiene sus campos "anterior" en solo lectura, precargados
 * desde el pozo seleccionado en el paso 1 (usePozoFindById) — el
 * técnico solo escribe los valores "nuevo".
 *
 * Es autocontenido (tiene su propio `useForm`, no usa
 * useFormContext como PasoDatos) porque este paso es 100% opcional:
 * no hay nada que el wizard padre necesite validar para dejar
 * avanzar. Los valores se combinan al payload final del mantenimiento
 * recién en mantenimiento-service.ts (pendiente).
 */
export function PasoCambioEquipo({ pozoId, control, watch, setValue, setIdCambioEquipo, mantenimiento }: PasoEquipoProps) {
    const [searchFilterTipoEquipoMotor] = useState<TablaComunFilter>({
        idTabla: null,
        idFila: null,
        codigo: CODIGO_TIPO_EQUIPO_MOTOR,
    })
    const [searchFilterTipoEquipoBomba] = useState<TablaComunFilter>({
        idTabla: null,
        idFila: null,
        codigo: CODIGO_TIPO_EQUIPO_BOMBA,
    })

    // Hooks
    const { data: pozo } = usePozoFindById(pozoId ?? undefined)
    const { data: tipoEquipoMotorArray } = useTablaComunFindAllByIds(searchFilterTipoEquipoMotor)
    const { data: tipoEquipoBombaArray } = useTablaComunFindAllByIds(searchFilterTipoEquipoBomba)

    // if(Array.isArray(tipoEquipoMotor))

    const [tipoEquipoMotor] = tipoEquipoMotorArray ?? [];
    const [tipoEquipoBomba] = tipoEquipoBombaArray ?? [];

    // const equipoMotor = mantenimiento?.cambioEquipos.find((element) => element.idTipoEquipo === )

    // const form = useForm<MantenimientoEquipo>({
    //     resolver: zodResolver(mantenimientoEquipoSchema),
    //     // defaultValues: mantenimientoEquipoDefaults,
    // })

    // const cambioMotor = datosForm.watch('cambioMotor')
    // const cambioBomba = datosForm.watch('cambioBomba')
    const cambioMotor = watch('cambioMotor')
    const cambioBomba = watch('cambioBomba')

    // Al llegar los datos del pozo, precarga los campos "anterior" —
    // no se sobreescribe si el usuario ya los venía editando (por
    // eso no depende de cambioMotor/cambioBomba en el arreglo de
    // dependencias, solo de que `pozo` cambie).
    useEffect(() => {
        console.log(tipoEquipoBombaArray, tipoEquipoBomba)
        if (!pozo) return
        console.log(cambioMotor, cambioBomba)
        if (cambioMotor && tipoEquipoMotor) setValue('cambioEquipoMotorSave.idTipoEquipo', tipoEquipoMotor.id)
        if (cambioBomba && tipoEquipoBomba) setValue('cambioEquipoBombaSave.idTipoEquipo', tipoEquipoBomba.id)
        setValue('cambioEquipoMotorSave.motorMarcaActualAnterior', pozo.marca)
        setValue('cambioEquipoMotorSave.serieAnterior', pozo.serieMotorActual)
        setValue('cambioEquipoMotorSave.hpAnterior', pozo.hpActual)
        setValue('cambioEquipoMotorSave.rpmAnterior', pozo.rpmActual)
        // El pozo no trackea marca/HP/RPM de la bomba por separado
        // (solo su serie) — ver features/pozos/data/schema.ts.
        setValue('cambioEquipoBombaSave.serieAnterior', pozo.serieBombaActual)
    }, [pozo, setValue, cambioMotor, cambioBomba, tipoEquipoMotor, tipoEquipoBomba])

    // const { mutateAsync: cambioEquipoCreate } = useCambioEquipoCreate();

    useEffect(() => {
        // console.log(mantenimiento?.cambioEquipos)
        if (!mantenimiento?.cambioEquipos) return;
        // console.log(mantenimiento?.cambioEquipos)
        if (tipoEquipoMotor) {
            const equipoMotor = mantenimiento.cambioEquipos.find(
                (element) => element.idTipoEquipo === tipoEquipoMotor.id
            );

            if (equipoMotor) {
                console.log(cambioMotor)
                setValue('cambioMotor', true);
                // setValue('idCambioEquipoMotor', equipoMotor.id);
                setIdCambioEquipo?.('motor', equipoMotor.id)
                setValue('cambioEquipoMotorSave.idTipoEquipo', tipoEquipoMotor.id);
                setValue('cambioEquipoMotorSave.motorMarcaActualNuevo', equipoMotor.motorMarcaActualNuevo ?? '');
                setValue('cambioEquipoMotorSave.serieNuevo', equipoMotor.serieNuevo ?? '');
                setValue('cambioEquipoMotorSave.hpNuevo', equipoMotor.hpNuevo ?? 0);
                setValue('cambioEquipoMotorSave.rpmNuevo', equipoMotor.rpmNuevo ?? 0);
                setValue('cambioEquipoMotorSave.observacion', equipoMotor.observacion ?? null);
            }
        }

        if (tipoEquipoBomba) {
            console.log(tipoEquipoBomba)
            const equipoBomba = mantenimiento.cambioEquipos.find(
                (element) => element.idTipoEquipo === tipoEquipoBomba.id
            );
            console.log(mantenimiento, equipoBomba)
            if (equipoBomba) {
                console.log(tipoEquipoBomba, equipoBomba)
                setValue('cambioBomba', true);
                // setValue('idCambioEquipoBomba', equipoBomba.id);
                setIdCambioEquipo?.('bomba', equipoBomba.id)
                setValue('cambioEquipoBombaSave.idTipoEquipo', tipoEquipoBomba.id);
                setValue('cambioEquipoBombaSave.serieNuevo', equipoBomba.serieNuevo ?? '');
                setValue('cambioEquipoBombaSave.observacion', equipoBomba.observacion ?? null);
            }
        }

    }, [mantenimiento?.cambioEquipos, tipoEquipoMotor, tipoEquipoBomba, setValue]);

    return (
        // <Form {...datosForm}>
        //     <div className='flex flex-col gap-5'>
        //         <SeccionEquipo
        //             titulo='Motor'
        //             checkboxName='cambioMotor'
        //             checked={cambioMotor}
        //             prefix='cambioEquipoMotorSave'
        //             form={datosForm}
        //         />
        //         <SeccionEquipo
        //             titulo='Bomba'
        //             checkboxName='cambioBomba'
        //             checked={cambioBomba}
        //             prefix='cambioEquipoBombaSave'
        //             form={datosForm}
        //         />
        //     </div>
        // </Form>
        <div className='flex flex-col gap-5'>
            <SeccionEquipo
                titulo='Motor'
                checkboxName='cambioMotor'
                checked={cambioMotor}
                prefix='cambioEquipoMotorSave'
                control={control}
            />

            <SeccionEquipo
                titulo='Bomba'
                checkboxName='cambioBomba'
                checked={cambioBomba}
                prefix='cambioEquipoBombaSave'
                control={control}
            />
        </div>
    )
}

interface SeccionEquipoProps {
    titulo: string
    checkboxName: 'cambioMotor' | 'cambioBomba'
    prefix: 'cambioEquipoMotorSave' | 'cambioEquipoBombaSave'
    checked: boolean
    // form: ReturnType<typeof useForm<NuevoMantenimientoDatos>>
    control: Control<MantenimientoBaseDatos>
}

function SeccionEquipo({ titulo, checkboxName, prefix, checked, control }: SeccionEquipoProps) {
    return (
        <div className='rounded-md border p-3.5'>
            <FormField
                // control={form.control}
                control={control}
                name={`${checkboxName}`}
                render={({ field }) => (
                    <FormItem className='mb-3 flex flex-row items-center gap-2 space-y-0'>
                        <FormControl>
                            <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                            />
                        </FormControl>
                        <FormLabel className='font-medium'>
                            Se cambió el {titulo.toLowerCase()}
                        </FormLabel>
                    </FormItem>
                )}
            />

            {checked && (
                <div className='flex flex-col gap-3'>
                    <div className='grid grid-cols-2 gap-3'>
                        {
                            prefix == 'cambioEquipoMotorSave' &&
                            <>
                                <FormField
                                    // control={form.control}
                                    control={control}
                                    name={`${prefix}.motorMarcaActualAnterior`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className='text-muted-foreground text-xs'>
                                                Marca anterior
                                            </FormLabel>
                                            <FormControl>
                                                <Input disabled value={field.value ?? '—'} />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    // control={form.control}
                                    control={control}
                                    name={`${prefix}.motorMarcaActualNuevo`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className='text-xs'>Marca nueva</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder={`Serie de ${titulo.toLowerCase()} nuevo`}
                                                    {...field}
                                                    value={field.value ?? ''}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </>
                        }
                        <FormField
                            // control={form.control}
                            control={control}
                            name={`${prefix}.serieAnterior`}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className='text-muted-foreground text-xs'>
                                        Serie anterior
                                    </FormLabel>
                                    <FormControl>
                                        <Input disabled value={field.value ?? '—'} />
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                        <FormField
                            // control={form.control}
                            control={control}
                            name={`${prefix}.serieNuevo`}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className='text-xs'>Serie nueva</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder={`Serie de ${titulo.toLowerCase()} nuevo`}
                                            {...field}
                                            value={field.value ?? ''}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        {
                            prefix == 'cambioEquipoMotorSave' &&
                            <>
                                <FormField
                                    // control={form.control}
                                    control={control}
                                    name={`${prefix}.hpAnterior`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className='text-muted-foreground text-xs'>
                                                HP anterior
                                            </FormLabel>
                                            <FormControl>
                                                <Input disabled value={field.value ?? '—'} />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    // control={form.control}
                                    control={control}
                                    name={`${prefix}.hpNuevo`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className='text-xs'>HP nuevo</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type='number'
                                                    placeholder='HP nuevo'
                                                    value={field.value ?? ''}
                                                    onChange={(e) =>
                                                        field.onChange(
                                                            e.target.value === ''
                                                                ? null
                                                                : Number(e.target.value)
                                                        )
                                                    }
                                                />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    // control={form.control}
                                    control={control}
                                    name={`${prefix}.rpmAnterior`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className='text-muted-foreground text-xs'>
                                                RPM anterior
                                            </FormLabel>
                                            <FormControl>
                                                <Input disabled value={field.value ?? '—'} />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    // control={form.control}
                                    control={control}
                                    name={`${prefix}.rpmNuevo`}
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className='text-xs'>RPM nuevo</FormLabel>
                                            <FormControl>
                                                <Input
                                                    type='number'
                                                    placeholder='RPM nuevo'
                                                    value={field.value ?? ''}
                                                    onChange={(e) =>
                                                        field.onChange(
                                                            e.target.value === ''
                                                                ? null
                                                                : Number(e.target.value)
                                                        )
                                                    }
                                                />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                            </>
                        }
                    </div>

                    <FormField
                        // control={form.control}
                        control={control}
                        name={`${prefix}.observacion`}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className='text-xs'>
                                    Observación del cambio
                                </FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder={`Motivo del cambio de ${titulo.toLowerCase()}`}
                                        className='resize-none'
                                        {...field}
                                        value={field.value ?? ''}
                                    />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                </div>
            )}
        </div>
    )
}