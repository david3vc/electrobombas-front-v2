import { useEffect, useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { MantenimientoTrabajadorRequest, trabajadoresPlaceholder } from '@/features/trabajadores/data/schema'
import { UseFormReturn, UseFormSetValue  } from 'react-hook-form'
import { MantenimientoBaseDatos, NuevoMantenimientoDatos } from '../../data/schema'
import { TablaComunFilter } from '@/lib/tabla-comun-schema'
import { useTablaComunFindAllByIds } from '@/lib/use-tabla-comun'

interface PasoPersonalProps {
    trabajadorIds: number[]
    onChange: (trabajadorIds: number[]) => void
    // datosForm: UseFormReturn<any>
    setValue: UseFormSetValue<MantenimientoBaseDatos>
}

/**
 * Paso 5 del wizard: selector de personal (mantenimiento_trabajador,
 * N:N). Es un componente controlado, mismo patrón que PasoPozo — el
 * padre (nuevo/index.tsx) guarda `trabajadorIds` como estado simple
 * y puede validar "al menos un trabajador" en su `handleNext`, igual
 * que ya hace con `pozoId`.
 *
 * TODO: reemplazar `trabajadoresPlaceholder` por un hook real
 * (useTrabajadorFindAll) cuando migremos ese módulo — ver
 * features/trabajadores/data/schema.ts.
 */
export function PasoPersonal({ trabajadorIds, onChange, setValue }: PasoPersonalProps) {
    const [query, setQuery] = useState('')
    const [searchFilterTrabajadores] = useState<TablaComunFilter>({
            idTabla: 3,
            idFila: null,
            codigo: null,
        })
    
    // Hooks
    const { data: trabajadoresData } = useTablaComunFindAllByIds(searchFilterTrabajadores)

    const trabajadoresActivos = useMemo(
        () => trabajadoresPlaceholder.filter((t) => t.estado),
        []
    )

    const filtrados = useMemo(() => {
        const q = query.trim().toLowerCase()
        if (!q) return trabajadoresActivos
        return trabajadoresActivos.filter((t) =>
            t.nombreCompleto?.toLowerCase().includes(q)
        )
    }, [trabajadoresActivos, query])

    const seleccionados = trabajadoresData?.filter((t) =>
        trabajadorIds.includes(t.id)
    )

    const toggle = (id: number) => {
        if (trabajadorIds.includes(id)) {
            onChange(trabajadorIds.filter((existing) => existing !== id))
        } else {
            onChange([...trabajadorIds, id])
        }
    }

    const remove = (id: number) => {
        onChange(trabajadorIds.filter((existing) => existing !== id))
    }

    // useEffect(() => {
    //         if(Array.isArray(seleccionados)){
    //             const listaTrabajadores: MantenimientoTrabajadorRequest[] = seleccionados.map((s) => {
    //                 return{
    //                     idTrabajador: s.id,
    //                     idMantenimiento: null
    //                 }
    //             })
    //             datosForm.setValue('mantenimientoTrabajadoresSave', listaTrabajadores);
    //         }
    //     }, [datosForm, seleccionados])

    useEffect(() => {
        const listaTrabajadores: MantenimientoTrabajadorRequest[] =
            trabajadorIds.map((id) => ({
                idTrabajador: id,
                idMantenimiento: null
            }))
            
        setValue(
            'mantenimientoTrabajadoresSave',
            listaTrabajadores
        )
        // onChange(trabajadorIds)
    }, [trabajadorIds, setValue])

    return (
        <div className='grid grid-cols-2 gap-4'>
            <div>
                <div className='relative mb-2'>
                    <Search className='text-muted-foreground absolute start-2.5 top-1/2 size-4 -translate-y-1/2' />
                    <Input
                        placeholder='Buscar trabajador...'
                        className='ps-8'
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>
                <div className='flex max-h-64 flex-col gap-1 overflow-y-auto rounded-md border p-2'>
                    {trabajadoresData?.length === 0 && (
                        <p className='text-muted-foreground p-2 text-sm'>
                            Sin resultados.
                        </p>
                    )}
                    {trabajadoresData?.map((trabajador) => (
                        <label
                            key={trabajador.id}
                            className='hover:bg-accent flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm'
                        >
                            <Checkbox
                                checked={trabajadorIds.includes(trabajador.id)}
                                onCheckedChange={() => toggle(trabajador.id)}
                            />
                            {trabajador.descripcion}
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <p className='text-muted-foreground mb-2 text-sm'>
                    Seleccionados ({seleccionados?.length})
                </p>
                {seleccionados?.length === 0 ? (
                    <p className='text-muted-foreground rounded-md border border-dashed p-3.5 text-sm'>
                        Aún no seleccionas a nadie.
                    </p>
                ) : (
                    <div className='flex max-h-64 flex-col gap-1 overflow-y-auto'>
                        {seleccionados?.map((trabajador) => (
                            <div
                                key={trabajador.id}
                                className='bg-accent flex items-center justify-between rounded-md px-2.5 py-1.5 text-sm'
                            >
                                {trabajador.descripcion}
                                <button
                                    type='button'
                                    onClick={() => remove(trabajador.id)}
                                    className='text-muted-foreground hover:text-foreground'
                                >
                                    <X className='size-3.5' />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}



// import { useState } from 'react'
// import { Check, Plus, X } from 'lucide-react'
// import { cn } from '@/lib/utils'
// import { Button } from '@/components/ui/button'
// import {
//     Command,
//     CommandEmpty,
//     CommandGroup,
//     CommandInput,
//     CommandItem,
//     CommandList,
// } from '@/components/ui/command'
// import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
// import { trabajadoresPlaceholder } from '@/features/trabajadores/data/schema'

// interface PasoPersonalProps {
//     trabajadorIds: number[]
//     onChange: (trabajadorIds: number[]) => void
// }

// /**
//  * Paso 5 del wizard: selector de personal (mantenimiento_trabajador,
//  * N:N), estilo combobox — un solo campo con los seleccionados como
//  * chips removibles + un botón "Agregar" que abre un buscador
//  * (Popover + Command, el patrón estándar de shadcn para
//  * multi-select).
//  *
//  * Sigue siendo un componente controlado (mismo patrón que
//  * PasoPozo): el padre guarda `trabajadorIds` como estado simple.
//  *
//  * TODO: reemplazar `trabajadoresPlaceholder` por un hook real
//  * (useTrabajadorFindAll) cuando migremos ese módulo — ver
//  * features/trabajadores/data/schema.ts.
//  */
// export function PasoPersonal({ trabajadorIds, onChange }: PasoPersonalProps) {
//     const [open, setOpen] = useState(false)

//     const trabajadoresActivos = trabajadoresPlaceholder.filter((t) => t.estado)
//     const seleccionados = trabajadoresActivos.filter((t) =>
//         trabajadorIds.includes(t.id)
//     )

//     const toggle = (id: number) => {
//         if (trabajadorIds.includes(id)) {
//             onChange(trabajadorIds.filter((existing) => existing !== id))
//         } else {
//             onChange([...trabajadorIds, id])
//         }
//     }

//     const remove = (id: number) => {
//         onChange(trabajadorIds.filter((existing) => existing !== id))
//     }

//     return (
//         <>
//         <div>
//             <p className='mb-2 text-sm font-medium'>Trabajadores asignados *</p>

//             <div className='flex min-h-11 flex-wrap items-center gap-1.5 rounded-md border p-2'>
//                 {seleccionados.map((trabajador) => (
//                     <span
//                         key={trabajador.id}
//                         className='bg-accent text-accent-foreground flex items-center gap-1 rounded-full py-1 ps-3 pe-2 text-sm font-medium'
//                     >
//                         {trabajador.nombreCompleto}
//                         <button
//                             type='button'
//                             onClick={() => remove(trabajador.id)}
//                             className='hover:bg-accent-foreground/10 rounded-full p-0.5'
//                         >
//                             <X className='size-3' />
//                         </button>
//                     </span>
//                 ))}

//                 <Popover open={open} onOpenChange={setOpen}>
//                     <PopoverTrigger asChild>
//                         <Button
//                             type='button'
//                             variant='link'
//                             size='sm'
//                             className='h-7 gap-1 px-2 text-sm'
//                         >
//                             <Plus className='size-3.5' />
//                             Agregar
//                         </Button>
//                     </PopoverTrigger>
//                     <PopoverContent className='w-64 p-0' align='start'>
//                         <Command>
//                             <CommandInput placeholder='Buscar trabajador...' />
//                             <CommandList>
//                                 <CommandEmpty>Sin resultados.</CommandEmpty>
//                                 <CommandGroup>
//                                     {trabajadoresActivos.map((trabajador) => {
//                                         const isSelected = trabajadorIds.includes(
//                                             trabajador.id
//                                         )
//                                         return (
//                                             <CommandItem
//                                                 key={trabajador.id}
//                                                 value={trabajador.nombreCompleto}
//                                                 onSelect={() => toggle(trabajador.id)}
//                                             >
//                                                 <Check
//                                                     className={cn(
//                                                         'size-4',
//                                                         isSelected
//                                                             ? 'opacity-100'
//                                                             : 'opacity-0'
//                                                     )}
//                                                 />
//                                                 {trabajador.nombreCompleto}
//                                             </CommandItem>
//                                         )
//                                     })}
//                                 </CommandGroup>
//                             </CommandList>
//                         </Command>
//                     </PopoverContent>
//                 </Popover>
//             </div>
//         </div>

        
//         </>
//     )
// }
