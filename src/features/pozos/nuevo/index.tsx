
// import { useNavigate } from '@tanstack/react-router'
// import { useForm } from 'react-hook-form'
// import { zodResolver } from '@hookform/resolvers/zod'
// import { ArrowLeft, Save } from 'lucide-react'
// import { toast } from 'sonner'

// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Label } from '@/components/ui/label'
// import {
//     Card,
//     CardContent,
//     CardDescription,
//     CardHeader,
//     CardTitle,
// } from '@/components/ui/card'

// import { Header } from '@/components/layout/header'
// import { Main } from '@/components/layout/main'
// import { ConfigDrawer } from '@/components/config-drawer'
// import { ProfileDropdown } from '@/components/profile-dropdown'
// import { Search } from '@/components/search'
// import { ThemeSwitch } from '@/components/theme-switch'

// import { usePozoCreate } from '../data/pozo-hooks'
// import {
//     pozoRequestSchema,
//     ubicacionesPlaceholder,
//     type PozoRequest,
// } from '../data/schema'

// export function NuevoPozo() {
//     const navigate = useNavigate()
//     const createPozo = usePozoCreate()

//     const form = useForm<PozoRequest>({
//         resolver: zodResolver(pozoRequestSchema),
//         defaultValues: {
//             numero: '',
//             marca: null,
//             diametro: null,
//             hpActual: null,
//             rpmActual: null,
//             serieMotorActual: null,
//             serieBombaActual: null,
//             idUbicacion: null,
//         },
//     })

//     const onSubmit = async (values: PozoRequest) => {
//         try {
//             await createPozo.mutateAsync(values)
//             navigate({ to: '/pozos' })
//         } catch {
//             toast.error('No se pudo registrar el pozo.')
//         }
//     }

//     return (
//         <>
//             <Header fixed>
//                 <Search className='me-auto' />
//                 <ThemeSwitch />
//                 <ConfigDrawer />
//                 <ProfileDropdown />
//             </Header>

//             <Main className='flex flex-1 flex-col gap-4 sm:gap-6'>
//                 <div className='flex items-center gap-3'>
//                     <Button
//                         variant='outline'
//                         size='icon'
//                         onClick={() => navigate({ to: '/pozos' })}
//                     >
//                         <ArrowLeft className='size-4' />
//                     </Button>

//                     <div>
//                         <h2 className='text-2xl font-bold tracking-tight'>
//                             Registrar pozo
//                         </h2>
//                         <p className='text-muted-foreground'>
//                             Ingresa la información del nuevo pozo tubular.
//                         </p>
//                     </div>
//                 </div>

//                 <form
//                     onSubmit={form.handleSubmit(onSubmit)}
//                     className='space-y-5'
//                 >
//                     <Card>
//                         <CardHeader>
//                             <CardTitle>Información general</CardTitle>
//                             <CardDescription>
//                                 Datos de identificación y ubicación del pozo.
//                             </CardDescription>
//                         </CardHeader>

//                         <CardContent className='grid gap-5 sm:grid-cols-2'>
//                             <div className='space-y-2'>
//                                 <Label htmlFor='numero'>
//                                     Número del pozo *
//                                 </Label>
//                                 <Input
//                                     id='numero'
//                                     placeholder='Ej. Pozo 01'
//                                     {...form.register('numero')}
//                                 />
//                                 {form.formState.errors.numero && (
//                                     <p className='text-sm text-destructive'>
//                                         {form.formState.errors.numero.message}
//                                     </p>
//                                 )}
//                             </div>

//                             <div className='space-y-2'>
//                                 <Label htmlFor='idUbicacion'>
//                                     Ubicación
//                                 </Label>
//                                 <select
//                                     id='idUbicacion'
//                                     className='flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm'
//                                     {...form.register('idUbicacion', {
//                                         setValueAs: (value) =>
//                                             value === '' ? null : Number(value),
//                                     })}
//                                 >
//                                     <option value=''>
//                                         Seleccionar ubicación
//                                     </option>
//                                     {ubicacionesPlaceholder.map((item) => (
//                                         <option key={item.id} value={item.id}>
//                                             {item.descripcion}
//                                         </option>
//                                     ))}
//                                 </select>
//                             </div>

//                             <div className='space-y-2'>
//                                 <Label htmlFor='marca'>Marca</Label>
//                                 <Input
//                                     id='marca'
//                                     placeholder='Marca del equipo'
//                                     {...form.register('marca', {
//                                         setValueAs: (value) =>
//                                             value?.trim() || null,
//                                     })}
//                                 />
//                             </div>

//                             <div className='space-y-2'>
//                                 <Label htmlFor='diametro'>
//                                     Diámetro (pulgadas)
//                                 </Label>
//                                 <Input
//                                     id='diametro'
//                                     type='number'
//                                     step='any'
//                                     placeholder='Ej. 12'
//                                     {...form.register('diametro', {
//                                         setValueAs: (value) =>
//                                             value === ''
//                                                 ? null
//                                                 : Number(value),
//                                     })}
//                                 />
//                             </div>
//                         </CardContent>
//                     </Card>

//                     <Card>
//                         <CardHeader>
//                             <CardTitle>
//                                 Características del equipo actual
//                             </CardTitle>
//                             <CardDescription>
//                                 Información del motor y la bomba instalados
//                                 actualmente.
//                             </CardDescription>
//                         </CardHeader>

//                         <CardContent className='grid gap-5 sm:grid-cols-2'>
//                             <div className='space-y-2'>
//                                 <Label htmlFor='hpActual'>HP actual</Label>
//                                 <Input
//                                     id='hpActual'
//                                     type='number'
//                                     step='any'
//                                     placeholder='Ej. 50'
//                                     {...form.register('hpActual', {
//                                         setValueAs: (value) =>
//                                             value === ''
//                                                 ? null
//                                                 : Number(value),
//                                     })}
//                                 />
//                             </div>

//                             <div className='space-y-2'>
//                                 <Label htmlFor='rpmActual'>RPM actual</Label>
//                                 <Input
//                                     id='rpmActual'
//                                     type='number'
//                                     placeholder='Ej. 1800'
//                                     {...form.register('rpmActual', {
//                                         setValueAs: (value) =>
//                                             value === ''
//                                                 ? null
//                                                 : Number(value),
//                                     })}
//                                 />
//                             </div>

//                             <div className='space-y-2'>
//                                 <Label htmlFor='serieMotorActual'>
//                                     Serie del motor
//                                 </Label>
//                                 <Input
//                                     id='serieMotorActual'
//                                     placeholder='Número de serie del motor'
//                                     {...form.register('serieMotorActual', {
//                                         setValueAs: (value) =>
//                                             value?.trim() || null,
//                                     })}
//                                 />
//                             </div>

//                             <div className='space-y-2'>
//                                 <Label htmlFor='serieBombaActual'>
//                                     Serie de la bomba
//                                 </Label>
//                                 <Input
//                                     id='serieBombaActual'
//                                     placeholder='Número de serie de la bomba'
//                                     {...form.register('serieBombaActual', {
//                                         setValueAs: (value) =>
//                                             value?.trim() || null,
//                                     })}
//                                 />
//                             </div>
//                         </CardContent>
//                     </Card>

//                     <div className='flex justify-end gap-2'>
//                         <Button
//                             type='button'
//                             variant='outline'
//                             onClick={() => navigate({ to: '/pozos' })}
//                         >
//                             Cancelar
//                         </Button>

//                         <Button
//                             type='submit'
//                             disabled={createPozo.isPending}
//                         >
//                             <Save className='mr-2 size-4' />
//                             {createPozo.isPending
//                                 ? 'Guardando...'
//                                 : 'Guardar pozo'}
//                         </Button>
//                     </div>
//                 </form>
//             </Main>
//         </>
//     )
// }





// features/pozos/registrar/index.tsx
import { useNavigate } from '@tanstack/react-router'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { PozoForm } from '../components/pozo-form'
import { usePozoCreate } from '../data/pozo-hooks'
import type { PozoRequest } from '../data/schema'

export function NuevoPozo() {
    const navigate = useNavigate()
    const { mutate, isPending } = usePozoCreate()

    const handleSubmit = (values: PozoRequest) => {
        mutate(values, {
            // el toast de éxito ya lo dispara usePozoCreate
            onSuccess: () => navigate({ to: '/pozos' }),
        })
    }

    return (
        <>
            <Header fixed>
                <Search className='me-auto' />
                <ThemeSwitch />
                <ConfigDrawer />
                <ProfileDropdown />
            </Header>

            <Main>
                <h1 className='mb-6 text-2xl font-bold tracking-tight'>
                    Registrar pozo
                </h1>
                <Separator className='my-4 lg:my-6' />
                <Card className='max-w-4xl'>
                    <CardHeader>
                        <CardTitle className='text-lg font-medium'>
                            Información del pozo
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <PozoForm
                            onSubmit={handleSubmit}
                            onCancel={() => navigate({ to: '/pozos' })}
                            isPending={isPending}
                        />
                    </CardContent>
                </Card>
            </Main>
        </>
    )
}
