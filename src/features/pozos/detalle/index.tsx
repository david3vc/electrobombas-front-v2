import { ConfigDrawer } from "@/components/config-drawer";
import { Header } from "@/components/layout/header";
import { Main } from "@/components/layout/main";
import { ProfileDropdown } from "@/components/profile-dropdown";
import { Search } from "@/components/search";
import { ThemeSwitch } from "@/components/theme-switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from '@/components/ui/separator'
import { usePozoFindById } from "../data/pozo-hooks";
import { useParams } from "@tanstack/react-router";
import { MantenimientoHistorialTable } from "./components/mantenimiento-historial-table";


export function DetallePozo() {
    const { id } = useParams({ from: '/_authenticated/pozos/detalle/$id' })
    // hooks
    const { data: pozoData } = usePozoFindById(Number(id));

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
                    Detalle Pozo
                </h1>
                <Separator className='my-4 lg:my-6' />
                <div className='grid gap-4 sm:grid-cols-1 lg:grid-cols-12'>
                    <Card className='lg:col-span-4'>
                        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                            <CardTitle className='text-lg font-medium'>
                                Información general
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className='space-y-6'>
                                <div className='flex items-center justify-between text-sm'>
                                    <span className='text-muted-foreground'>Número del pozo:</span>
                                    <span className='font-bold text-foreground'>{pozoData?.numero ?? '-'}</span>
                                </div>
                                <div className='flex items-center justify-between text-sm'>
                                    <span className='text-muted-foreground'>Ubicación:</span>
                                    <span className='font-bold text-foreground'>{pozoData?.ubicacion?.descripcion ?? '-'}</span>
                                </div>
                                <div className='flex items-center justify-between text-sm'>
                                    <span className='text-muted-foreground'>Diámetro del pozo:</span>
                                    <span className='font-bold text-foreground'>{pozoData?.diametro ? `${pozoData?.diametro} "` : '-'}</span>
                                </div>
                                <div className='flex items-center justify-between text-sm'>
                                    <span className='text-muted-foreground'>Estado:</span>
                                    <span className='font-bold text-foreground'>{pozoData?.estado ? 'Activo' : 'Inactivo'}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className='lg:col-span-8'>
                        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                            <CardTitle className='text-lg font-medium'>
                                Estado actual (último mantenimiento)
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className='grid grid-cols-1 gap-6 pt-4 md:grid-cols-2'>
                                <div className='space-y-3'>
                                    <div className='flex items-center justify-between text-sm'>
                                        <span className='text-muted-foreground'>Serie motor:</span>
                                        <span className='font-bold text-foreground'>{pozoData?.serieMotorActual}</span>
                                    </div>
                                    <div className='flex items-center justify-between text-sm'>
                                        <span className='text-muted-foreground'>Serie bomba:</span>
                                        <span className='font-bold text-foreground'>{pozoData?.serieBombaActual}</span>
                                    </div>
                                    <div className='flex items-center justify-between text-sm'>
                                        <span className='text-muted-foreground'>HP:</span>
                                        <span className='font-bold text-foreground'>{pozoData?.hpActual}</span>
                                    </div>
                                    <div className='flex items-center justify-between text-sm'>
                                        <span className='text-muted-foreground'>RPM:</span>
                                        <span className='font-bold text-foreground'>{pozoData?.rpmActual}</span>
                                    </div>
                                    <div className='flex items-center justify-between text-sm'>
                                        <span className='text-muted-foreground'>Cantidad de tubos:</span>
                                        <span className='font-bold text-foreground'>{pozoData?.ultimoMantenimiento?.cantidadTubos}</span>
                                    </div>
                                    <div className='flex items-center justify-between text-sm'>
                                        <span className='text-muted-foreground'>Nº impulsores:</span>
                                        <span className='font-bold text-foreground'>{pozoData?.ultimoMantenimiento?.numeroImpulsores}</span>
                                    </div>
                                </div>

                                <div className='space-y-3 md:border-l md:pl-6 border-border'>
                                    <div className='flex items-center justify-between text-sm'>
                                        <span className='text-muted-foreground'>Nivel estático:</span>
                                        <span className='font-bold text-foreground'>{pozoData?.ultimoMantenimiento?.nivelEstatico}</span>
                                    </div>
                                    <div className='flex items-center justify-between text-sm'>
                                        <span className='text-muted-foreground'>Profundidad:</span>
                                        <span className='font-bold text-foreground'>{pozoData?.ultimoMantenimiento?.profundidad}</span>
                                    </div>
                                    <div className='flex items-center justify-between text-sm'>
                                        <span className='text-muted-foreground'>Caudal:</span>
                                        <span className='font-bold text-foreground'>{pozoData?.ultimoMantenimiento?.caudalLps} L/s</span>
                                    </div>
                                    <div className='flex items-center justify-between text-sm'>
                                        <span className='text-muted-foreground'>Diámetro del tubo:</span>
                                        <span className='font-bold text-foreground'>{pozoData?.ultimoMantenimiento?.diametroTubo}</span>
                                    </div>
                                    <div className='flex items-center justify-between text-sm'>
                                        <span className='text-muted-foreground'>Amperaje:</span>
                                        <span className='font-bold text-foreground'>{pozoData?.ultimoMantenimiento?.amperaje}</span>
                                    </div>
                                    <div className='flex items-center justify-between text-sm'>
                                        <span className='text-muted-foreground'>Voltaje:</span>
                                        <span className='font-bold text-foreground'>{pozoData?.ultimoMantenimiento?.voltaje}</span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                </div>
                <div className='mt-5'>
                    <Card>
                        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                            <CardTitle className='text-lg font-medium'>
                                Historial de mantenimientos
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <MantenimientoHistorialTable idPozo={Number(id)} />
                        </CardContent>
                    </Card>
                </div>
            </Main>
        </>
    )
}