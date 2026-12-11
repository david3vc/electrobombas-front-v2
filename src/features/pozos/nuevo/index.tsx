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
