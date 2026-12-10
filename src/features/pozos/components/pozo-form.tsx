import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import {
    Form,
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
import {
    type PozoRequest,
    pozoRequestSchema,
} from '../data/schema'
import { useState } from 'react'
import { TablaComunFilter } from '@/lib/tabla-comun-schema'
import { useTablaComunFindAllByIds } from '@/lib/use-tabla-comun'

type PozoFormProps = {
    defaultValues?: PozoRequest
    onSubmit: (values: PozoRequest) => void
    onCancel: () => void
    isPending?: boolean
}

const emptyValues: PozoRequest = {
    numero: '',
    marca: null,
    diametro: null,
    hpActual: null,
    rpmActual: null,
    serieMotorActual: null,
    serieBombaActual: null,
    idUbicacion: null,
}

// Campos numéricos opcionales: '' -> null, y número en cualquier otro caso.
const toNumberOrNull = (value: string) => (value === '' ? null : Number(value))
// Campos de texto opcionales: '' -> null (el backend recibe null, no '').
const toStringOrNull = (value: string) => (value === '' ? null : value)

export function PozoForm({
    defaultValues,
    onSubmit,
    onCancel,
    isPending,
}: PozoFormProps) {
    const [searchFilterTipoMantenimiento] = useState<TablaComunFilter>({
            idTabla: 1,
            idFila: null,
            codigo: null,
        })

    const form = useForm<PozoRequest>({
        resolver: zodResolver(pozoRequestSchema),
        defaultValues: defaultValues ?? emptyValues,
    })

    const { data: ubicacionData } = useTablaComunFindAllByIds(
            searchFilterTipoMantenimiento
        )

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
                {/* Datos generales */}
                <section className='space-y-4'>
                    <h3 className='text-lg font-medium'>Datos del pozo</h3>
                    <div className='grid gap-4 md:grid-cols-3'>
                        <FormField
                            control={form.control}
                            name='numero'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Número *</FormLabel>
                                    <FormControl>
                                        <Input placeholder='Ej. P-12' {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name='idUbicacion'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Ubicación</FormLabel>
                                    <Select
                                        value={
                                            field.value != null
                                                ? String(field.value)
                                                : ''
                                        }
                                        onValueChange={(v) =>
                                            field.onChange(Number(v))
                                        }
                                    >
                                        <FormControl>
                                            <SelectTrigger className='w-full'>
                                                <SelectValue placeholder='Selecciona...' />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {ubicacionData?.map((u) => (
                                                <SelectItem
                                                    key={u.id}
                                                    value={String(u.id)}
                                                >
                                                    {u.descripcion}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name='diametro'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Diámetro (")</FormLabel>
                                    <FormControl>
                                        <Input
                                            type='number'
                                            step='any'
                                            value={field.value ?? ''}
                                            onChange={(e) =>
                                                field.onChange(
                                                    toNumberOrNull(e.target.value)
                                                )
                                            }
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </section>

                {/* Equipo actual */}
                <section className='space-y-4'>
                    <h3 className='text-lg font-medium'>Equipo actual</h3>
                    <div className='grid gap-4 md:grid-cols-3'>
                        <FormField
                            control={form.control}
                            name='marca'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Marca</FormLabel>
                                    <FormControl>
                                        <Input
                                            value={field.value ?? ''}
                                            onChange={(e) =>
                                                field.onChange(
                                                    toStringOrNull(e.target.value)
                                                )
                                            }
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name='hpActual'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>HP</FormLabel>
                                    <FormControl>
                                        <Input
                                            type='number'
                                            step='any'
                                            value={field.value ?? ''}
                                            onChange={(e) =>
                                                field.onChange(
                                                    toNumberOrNull(e.target.value)
                                                )
                                            }
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name='rpmActual'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>RPM</FormLabel>
                                    <FormControl>
                                        <Input
                                            type='number'
                                            value={field.value ?? ''}
                                            onChange={(e) =>
                                                field.onChange(
                                                    toNumberOrNull(e.target.value)
                                                )
                                            }
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name='serieMotorActual'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Serie del motor</FormLabel>
                                    <FormControl>
                                        <Input
                                            value={field.value ?? ''}
                                            onChange={(e) =>
                                                field.onChange(
                                                    toStringOrNull(e.target.value)
                                                )
                                            }
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name='serieBombaActual'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Serie de la bomba</FormLabel>
                                    <FormControl>
                                        <Input
                                            value={field.value ?? ''}
                                            onChange={(e) =>
                                                field.onChange(
                                                    toStringOrNull(e.target.value)
                                                )
                                            }
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </section>

                <div className='flex justify-end gap-2'>
                    <Button type='button' variant='outline' onClick={onCancel}>
                        Cancelar
                    </Button>
                    <Button type='submit' disabled={isPending}>
                        {isPending ? 'Guardando...' : 'Guardar'}
                    </Button>
                </div>
            </form>
        </Form>
    )
}
