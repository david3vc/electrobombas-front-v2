// features/pozos/editar/index.tsx
import { useNavigate, useParams } from '@tanstack/react-router'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { PozoForm } from '../components/pozo-form'
import { usePozoFindById, usePozoUpdate } from '../data/pozo-hooks'
import type { PozoRequest } from '../data/schema'

export function EditarPozo() {
    const { id } = useParams({ from: '/_authenticated/pozos/editar/$id' })
    const navigate = useNavigate()

    const { data: pozo, isLoading, isError } = usePozoFindById(Number(id))
    const { mutate, isPending } = usePozoUpdate()

    const handleSubmit = (values: PozoRequest) => {
        mutate(
            { id: Number(id), pozo: values },
            { onSuccess: () => navigate({ to: '/pozos' }) }
        )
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
                    Editar pozo
                </h1>
                <Separator className='my-4 lg:my-6' />
                <Card className='max-w-4xl'>
                    <CardHeader>
                        <CardTitle className='text-lg font-medium'>
                            Información del pozo
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {isLoading && (
                            <p className='text-muted-foreground'>Cargando...</p>
                        )}
                        {isError && (
                            <p className='text-destructive'>
                                No se pudo cargar el pozo.
                            </p>
                        )}
                        {pozo && (
                            // key: si cambia de pozo, el form se remonta con
                            // los defaultValues nuevos (solo se leen al montar).
                            <PozoForm
                                key={pozo.id}
                                defaultValues={{
                                    numero: pozo.numero ?? '',
                                    marca: pozo.marca,
                                    diametro: pozo.diametro,
                                    hpActual: pozo.hpActual,
                                    rpmActual: pozo.rpmActual,
                                    serieMotorActual: pozo.serieMotorActual,
                                    serieBombaActual: pozo.serieBombaActual,
                                    idUbicacion: pozo.idUbicacion,
                                }}
                                onSubmit={handleSubmit}
                                onCancel={() => navigate({ to: '/pozos' })}
                                isPending={isPending}
                            />
                        )}
                    </CardContent>
                </Card>
            </Main>
        </>
    )
}