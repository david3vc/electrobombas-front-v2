import { Link, getRouteApi } from '@tanstack/react-router'
import { CirclePlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { PozosTable } from './components/pozos-table'

const route = getRouteApi('/_authenticated/pozos/')

export function Pozos() {
    const search = route.useSearch()
    const navigate = route.useNavigate()

    return (
        <>
            <Header fixed>
                <Search className='me-auto' />
                <ThemeSwitch />
                <ConfigDrawer />
                <ProfileDropdown />
            </Header>

            <Main className='flex flex-1 flex-col gap-4 sm:gap-6'>
                <div className='flex flex-wrap items-end justify-between gap-2'>
                    <div>
                        <h2 className='text-2xl font-bold tracking-tight'>
                            Pozos
                        </h2>
                        <p className='text-muted-foreground'>
                            Gestiona los pozos tubulares registrados.
                        </p>
                    </div>
                    <Button asChild size='sm'>
                        <Link to='/pozos/registrar'>
                            <CirclePlus className='size-4' />
                            Nuevo pozo
                        </Link>
                    </Button>
                </div>
                <PozosTable search={search} navigate={navigate} />
            </Main>
        </>
    )
}
