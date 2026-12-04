import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Check, Search } from 'lucide-react'
import { type TablaComunFilter } from '@/lib/tabla-comun-schema'
import { useTablaComunFindAllByIds } from '@/lib/use-tabla-comun'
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
    usePozoCreate,
    usePozoPaginatedSearch,
} from '@/features/pozos/data/pozo-hooks'
import {
    pozoRequestSchema,
    type PozoRequest,
} from '@/features/pozos/data/schema'

interface PasoPozoProps {
    pozoId: number | null
    onChange: (pozoId: number | null) => void
}

/**
 * Paso 1 del wizard de "Nuevo mantenimiento": buscar el pozo por
 * número y seleccionarlo. Guarda solo el `pozoId` — el resto de la
 * info del pozo (serie motor, HP actual...) se muestra aquí como
 * referencia, pero NO se copia al resto del formulario (ver la
 * conversación sobre por qué: eso solo aplica en el paso de "Cambio
 * de equipo", como valores "anterior").
 *
 * Si no se encuentra el pozo, permite registrarlo ahí mismo con un
 * formulario mínimo (número + ubicación) — los campos "_actual" de
 * equipo (motor, HP, serie...) quedan null hasta que se registre el
 * primer "Cambio de equipo" en el paso 4 de este mismo wizard, que
 * para un pozo nuevo es, en la práctica, su primera instalación.
 */
export function PasoPozo({ pozoId, onChange }: PasoPozoProps) {
    const [query, setQuery] = useState('')
    const [debouncedQuery, setDebouncedQuery] = useState('')
    const [showCreate, setShowCreate] = useState(false)
    const [searchFilterTipoMantenimiento] = useState<TablaComunFilter>({
        idTabla: 1,
        idFila: null,
        codigo: null,
    })

    useEffect(() => {
        const timeout = setTimeout(() => setDebouncedQuery(query), 300)
        return () => clearTimeout(timeout)
    }, [query])

    const { data, isFetching } = usePozoPaginatedSearch({
        page: 1,
        perPage: 5,
        filter: {
            busqueda: debouncedQuery || null,
            numero: null
            // busqueda: debouncedQuery || null,
            // idUbicacion: null,
            // estado: true,
        },
    }, { enabled: debouncedQuery.length > 0 })

    const { data: ubicacionData } = useTablaComunFindAllByIds(
        searchFilterTipoMantenimiento
    )

    const results = data?.data ?? []
    const selected = results.find((p) => p.id === pozoId)
    const noResults = !isFetching && debouncedQuery && results.length === 0

    const createForm = useForm<PozoRequest>({
        resolver: zodResolver(pozoRequestSchema),
        defaultValues: {
            numero: query || undefined,
            diametro: null,
            marca: null,
            hpActual: null,
            serieMotorActual: null,
            serieBombaActual: null,
            rpmActual: null,
            idUbicacion: null,
        },
    })
    const pozoCreate = usePozoCreate()

    const onCreateSubmit = createForm.handleSubmit(async (values) => {
        console.log(values)
        const created = await pozoCreate.mutateAsync(values)
        onChange(created.id)
        setShowCreate(false)
    })

    return (
        <div>
            <div className='relative mb-4'>
                <Search className='absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground' />
                <Input
                    placeholder='Buscar por número o ubicación...'
                    className='ps-8'
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value)
                        setShowCreate(false)
                        if (pozoId != null) onChange(null)
                    }}
                />
            </div>

            {isFetching && debouncedQuery && (
                <p className='text-sm text-muted-foreground'>Buscando...</p>
            )}

            {noResults && !showCreate && (
                <div className='flex items-center justify-between rounded-md border border-dashed p-3.5'>
                    <p className='text-sm text-muted-foreground'>
                        No se encontró ningún pozo activo con ese número.
                    </p>
                    <Button
                        type='button'
                        variant='outline'
                        size='sm'
                        onClick={() => setShowCreate(true)}
                    >
                        Registrar pozo nuevo
                    </Button>
                </div>
            )}

            {noResults && showCreate && (
                <Form {...createForm}>
                    <div className='rounded-md border p-3.5'>
                        <p className='mb-3 text-sm font-medium'>
                            Registrar pozo nuevo
                        </p>
                        <div className='mb-3 grid grid-cols-2 gap-3'>
                            <FormField
                                control={createForm.control}
                                name='numero'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Número</FormLabel>
                                        <FormControl>
                                            <Input
                                                type='text'
                                                {...field}
                                                value={field.value ?? ''}
                                                onChange={(e) =>
                                                    field.onChange(
                                                        e.target.value
                                                    )
                                                }
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={createForm.control}
                                name='idUbicacion'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Ubicación</FormLabel>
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
                                                    <SelectValue placeholder='Selecciona' />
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
                                control={createForm.control}
                                name='marca'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Marca del motor</FormLabel>
                                        <FormControl>
                                            <Input
                                                type='text'
                                                {...field}
                                                value={field.value ?? ''}
                                                onChange={(e) =>
                                                    field.onChange(
                                                        e.target.value
                                                    )
                                                }
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={createForm.control}
                                name='diametro'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Diámetro</FormLabel>
                                        <FormControl>
                                            <Input
                                                type='number'
                                                {...field}
                                                value={field.value ?? ''}
                                                onChange={(e) =>
                                                    field.onChange(
                                                        Number(e.target.value)
                                                    )
                                                }
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={createForm.control}
                                name='hpActual'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>HP</FormLabel>
                                        <FormControl>
                                            <Input
                                                type='number'
                                                {...field}
                                                value={field.value ?? ''}
                                                onChange={(e) =>
                                                    field.onChange(
                                                        Number(e.target.value)
                                                    )
                                                }
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={createForm.control}
                                name='rpmActual'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>RPM</FormLabel>
                                        <FormControl>
                                            <Input
                                                type='number'
                                                {...field}
                                                value={field.value ?? ''}
                                                onChange={(e) =>
                                                    field.onChange(
                                                        Number(e.target.value)
                                                    )
                                                }
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={createForm.control}
                                name='serieMotorActual'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Serie del motor</FormLabel>
                                        <FormControl>
                                            <Input
                                                type='text'
                                                {...field}
                                                value={field.value ?? ''}
                                                onChange={(e) =>
                                                    field.onChange(
                                                        e.target.value
                                                    )
                                                }
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={createForm.control}
                                name='serieBombaActual'
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Serie de la bomba</FormLabel>
                                        <FormControl>
                                            <Input
                                                type='text'
                                                {...field}
                                                value={field.value ?? ''}
                                                onChange={(e) =>
                                                    field.onChange(
                                                        e.target.value
                                                    )
                                                }
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <p className='mb-3 text-xs text-muted-foreground'>
                            Los datos del equipo (motor, HP, serie) se registran
                            en el paso "Cambio de equipo".
                        </p>
                        <div className='flex justify-end gap-2'>
                            <Button
                                type='button'
                                variant='ghost'
                                size='sm'
                                onClick={() => setShowCreate(false)}
                            >
                                Cancelar
                            </Button>
                            <Button
                                type='button'
                                size='sm'
                                onClick={onCreateSubmit}
                                disabled={pozoCreate.isPending}
                            >
                                Registrar y continuar
                            </Button>
                        </div>
                    </div>
                </Form>
            )}

            {!selected && debouncedQuery && results.length > 0 && (
                <div className='flex flex-col gap-1'>
                    {results.map((pozo) => (
                        <button
                            key={pozo.id}
                            type='button'
                            onClick={() => onChange(pozo.id)}
                            className='flex items-center justify-between rounded-md border px-3 py-2 text-start text-sm hover:bg-accent'
                        >
                            <span className='font-medium'>
                                Pozo {pozo.numero}
                                {pozo.ubicacion && (
                                    <span className='font-normal text-muted-foreground'>
                                        {' '}
                                        · {pozo.ubicacion.descripcion}
                                    </span>
                                )}
                            </span>
                        </button>
                    ))}
                </div>
            )}

            {selected && (
                <div className='rounded-md border border-green-600/30 bg-green-600/10 p-3.5 dark:border-green-500/30 dark:bg-green-500/10'>
                    <div className='mb-2 flex items-center justify-between'>
                        <div className='flex items-center gap-1.5'>
                            <Check className='size-3.5 text-green-600 dark:text-green-500' />
                            <span className='text-xs font-medium text-green-700 dark:text-green-500'>
                                Pozo encontrado
                            </span>
                        </div>
                        <button
                            type='button'
                            onClick={() => {
                                onChange(null)
                                setQuery('')
                                setDebouncedQuery('')
                            }}
                            className='text-xs text-muted-foreground underline'
                        >
                            Cambiar
                        </button>
                    </div>
                    <p className='mb-2 text-sm font-medium'>
                        Pozo {selected.numero}
                        {selected.ubicacion &&
                            ` · ${selected.ubicacion.descripcion}`}
                    </p>
                    <div className='flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground'>
                        <span>
                            Diámetro:{' '}
                            <strong className='font-medium text-foreground'>
                                {selected.diametro ?? '—'}
                            </strong>
                        </span>
                        <span>
                            RPM:{' '}
                            <strong className='font-medium text-foreground'>
                                {selected.rpmActual ?? '—'}
                            </strong>
                        </span>
                        <span>
                            HP actual:{' '}
                            <strong className='font-medium text-foreground'>
                                {selected.hpActual ?? '—'} HP
                            </strong>
                        </span>
                    </div>
                </div>
            )}
        </div>
    )
}
