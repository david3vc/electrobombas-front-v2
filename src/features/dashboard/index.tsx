// features/dashboard/index.tsx
import { Link } from '@tanstack/react-router'
import { Droplets, ListChecks, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'

export function Dashboard() {
    return (
        <>
            <Header fixed>
                <Search className='me-auto' />
                <ThemeSwitch />
                <ConfigDrawer />
                <ProfileDropdown />
            </Header>

            <Main className='flex flex-1 flex-col items-center justify-center gap-8 text-center'>
                <div className='flex flex-col items-center gap-4'>
                    <div className='flex size-16 items-center justify-center rounded-full bg-primary/10'>
                        <Droplets className='size-8 text-primary' />
                    </div>
                    <div className='space-y-2'>
                        <h1 className='text-3xl font-bold tracking-tight sm:text-4xl'>
                            ¡Bienvenido al Sistema de Mantenimiento de Pozos!
                        </h1>
                        <p className='mx-auto max-w-xl text-muted-foreground'>
                            Registra y consulta la información de los pozos
                            tubulares y el historial de mantenimiento de sus
                            electrobombas.
                        </p>
                    </div>
                    <Button asChild size='lg'>
                        <Link to='/mantenimientos'>Ir a mantenimientos</Link>
                    </Button>
                </div>

                <div className='grid w-full max-w-3xl gap-4 sm:grid-cols-2'>
                    <Card>
                        <CardHeader className='flex flex-row items-center gap-3 space-y-0 pb-2'>
                            <ListChecks className='size-5 text-muted-foreground' />
                            <CardTitle className='text-base font-medium'>
                                Gestiona pozos
                            </CardTitle>
                        </CardHeader>
                        <CardContent className='text-start text-sm text-muted-foreground'>
                            Registra nuevos pozos, edítalos y revisa su estado
                            actual.
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className='flex flex-row items-center gap-3 space-y-0 pb-2'>
                            <Wrench className='size-5 text-muted-foreground' />
                            <CardTitle className='text-base font-medium'>
                                Mantenimientos
                            </CardTitle>
                        </CardHeader>
                        <CardContent className='text-start text-sm text-muted-foreground'>
                            Consulta el historial de desmontaje y montaje de
                            cada electrobomba.
                        </CardContent>
                    </Card>
                </div>
            </Main>
        </>
    )
}