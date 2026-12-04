import { useState } from 'react'
import { useForm, Control, UseFormWatch, UseFormSetValue } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form } from '@/components/ui/form'
import { Separator } from '@/components/ui/separator'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { useWizard } from '@/components/wizard/use-wizard'
import { WizardShell } from '@/components/wizard/wizard-shell'
import { PasoDatos } from '../components/steps/paso-datos'
import { PasoPozo } from '../components/steps/paso-pozo'
import { CheckCircle2 } from 'lucide-react'
import {
    MantenimientoBaseDatos,
    mantenimientoDatosDefaults,
    nuevoMantenimientoSchema,
    nuevoMantenimientoSchemaDatosDefaults,
} from '../data/schema'
import { mantenimientoWizardSteps } from './wizard-steps'
import { useMantenimientoCreate, useMantenimientoCreateCompleto } from '../data/mantenimiento-hooks'
import { useMedicionMantenimientoCreate } from '../../medicion-mantenimientos/data/medicion-mantenimiento-hooks'
import { PasoCambioEquipo } from '../components/steps/paso-cambio-equipo'
import { PasoPersonal } from '../components/steps/paso-personal'
import { MantenimientoTrabajadorRequest } from '@/features/trabajadores/data/schema'
import { useCambioEquipoCreate } from '@/features/cambio-equipo/data/cambio-equipo-hooks'
import { useMantenimientoTrabajadorCreate, useMantenimientoTrabajadorCreateList } from '@/features/trabajadores/data/trabajadores-hooks'
import { toast } from 'sonner'

const stepCopy: Record<string, { title: string; description: string }> = {
    pozo: {
        title: 'Buscar pozo',
        description: 'Escribe el número o la ubicación del pozo.',
    },
    datos: {
        title: 'Datos del mantenimiento',
        description: 'Tipo, fecha y horas de esta visita.',
    },
    // mediciones: {
    //     title: 'Mediciones',
    //     description: 'Registra las lecturas tomadas hoy.',
    // },
    equipo: {
        title: 'Cambio de equipo',
        description: 'Opcional — solo si se reemplazó motor o bomba.',
    },
    personal: {
        title: 'Personal',
        description: 'Quiénes realizaron el mantenimiento.',
    },
}

export function NuevoMantenimiento() {
    const wizard = useWizard(mantenimientoWizardSteps.map((s) => ({ ...s })))
    const copy = stepCopy[wizard.currentStep.id]

    const [pozoId, setPozoId] = useState<number | null>(null)
    const [trabajadorIds, setTrabajadorIds] = useState<number[]>([])

    // const datosForm = useForm({
    //     resolver: zodResolver(mantenimientoDatosSchema),
    //     defaultValues: mantenimientoDatosDefaults,
    // })
    const datosForm = useForm({
        resolver: zodResolver(nuevoMantenimientoSchema),
        defaultValues: nuevoMantenimientoSchemaDatosDefaults
    })

    const datosControl = datosForm.control as unknown as Control<MantenimientoBaseDatos>
    const datosWatch = datosForm.watch as unknown as UseFormWatch<MantenimientoBaseDatos>
    const datosSetValue = datosForm.setValue as unknown as UseFormSetValue<MantenimientoBaseDatos>

    const isPozoStep = wizard.currentStep.id === 'pozo'
    const isDatosStep = wizard.currentStep.id === 'datos'
    const isEquipoStep = wizard.currentStep.id === 'equipo'
    const isPersonalStep = wizard.currentStep.id === 'personal'

    // const { mutateAsync: mantenimientoCreate } = useMantenimientoCreate();
    // const mantenimientoCreate = useMantenimientoCreate();
    const medicionMantenimientoCreate = useMedicionMantenimientoCreate();
    const cambioEquipoCreate = useCambioEquipoCreate();
    const trabajadorCreate = useMantenimientoTrabajadorCreateList();
    const { mutateAsync: mantenimientoCreate, isPending: isLoadingCrear } = useMantenimientoCreateCompleto();
    // const trabajadoresCreate = useMan
    const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    const handleNext = async () => {
        if (isPozoStep && pozoId == null) return

        if (isDatosStep) {
            const valid = await datosForm.trigger()
            console.log(valid)
            if (!valid) return
        }

        if (isEquipoStep) {
            const valid = await datosForm.trigger()
            console.log(valid)
            console.log('Errores:', datosForm.formState.errors);
            console.log('Valores:', datosForm.getValues());
            if (!valid) return
        }

        if (isPersonalStep) {
            const valid = await datosForm.trigger()
            console.log(valid)
            if (!valid) return
        }

        if (wizard.isLastStep) {
            const datos = datosForm.getValues();
            console.log('guardar', datos);

            await toast.promise(
                Promise.all([mantenimientoCreate({
                    ...datos,
                    idPozo: pozoId
                }),
                ]),
                {
                    loading: 'Guardando mantenimiento...',
                    success: {
                        message: 'Mantenimiento guardado correctamente.',
                        // icon: <CheckCircle2 className="h-5 w-5 text-green-500" />
                    },
                    error: 'Ocurrió un problema'
                }
            )

            // const mantenimiento =
            // await mantenimientoCreate.mutateAsync({
            //     ...datos,
            //     idPozo: pozoId,
            // })

            // await medicionMantenimientoCreate.mutateAsync({
            //         ...datos.medicion,
            //         idMantenimiento: mantenimiento.id,
            //     })

            // if(datos.cambioEquipo.cambioMotor){
            //     await cambioEquipoCreate.mutateAsync({
            //         ...datos.cambioEquipo.motor,
            //         idMantenimiento: mantenimiento.id,
            //         idTipoEquipo: 49
            //     })
            // }

            // if(datos.cambioEquipo.cambioBomba){
            //     await cambioEquipoCreate.mutateAsync({
            //         ...datos.cambioEquipo.bomba,
            //         idMantenimiento: mantenimiento.id,
            //         idTipoEquipo: 50
            //     })
            // }

            // const payloadTrabajadores: MantenimientoTrabajadorRequest[] = datos.trabajadores.map(t => {
            //     return{
            //         ...t,
            //         idMantenimiento: mantenimiento.id
            //     }
            // })

            // await trabajadorCreate.mutateAsync(payloadTrabajadores)
        }

        wizard.goNext()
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
                    Nuevo mantenimiento
                </h1>
                <Separator className='my-4 lg:my-6' />
                <Form {...datosForm}>
                    <WizardShell
                        steps={mantenimientoWizardSteps.map((s) => ({ ...s }))}
                        statusOf={wizard.statusOf}
                        onSelectStep={wizard.goToStep}
                        stepTitle={copy.title}
                        stepDescription={copy.description}
                        isFirstStep={wizard.isFirstStep}
                        isLastStep={wizard.isLastStep}
                        isLoading={isLoadingCrear}
                        onBack={wizard.goBack}
                        onNext={handleNext}
                        nextDisabled={isPozoStep && pozoId == null}
                    >
                        {isPozoStep && (
                            <PasoPozo pozoId={pozoId} onChange={setPozoId} />
                        )}
                        {isDatosStep && <PasoDatos control={datosControl} />}
                        {isEquipoStep && <PasoCambioEquipo pozoId={pozoId} control={datosControl} watch={datosWatch} setValue={datosSetValue} />}
                        {isPersonalStep && <PasoPersonal trabajadorIds={trabajadorIds} onChange={setTrabajadorIds} setValue={datosSetValue} />}

                        {/* TODO: mismo patrón para los pasos restantes. */}
                        {!isPozoStep && !isDatosStep && !isEquipoStep && !isPersonalStep && (
                            <p className='text-sm text-muted-foreground'>
                                Formulario de "{copy.title}" — próximamente.
                            </p>
                        )}
                    </WizardShell>
                </Form>
            </Main>
        </>
    )
}
