import { useWizard } from "@/components/wizard/use-wizard";
import { mantenimientoWizardSteps } from "../nuevo/wizard-steps";
import { useEffect, useState } from "react";
import dayjs from 'dayjs'
import { useForm, Control, UseFormWatch, UseFormSetValue } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { editarMantenimientoSchema, editarMantenimientoSchemaDatosDefaults, MantenimientoBaseDatos } from "../data/schema";
import { Header } from "@/components/layout/header";
import { Search } from "@/components/search";
import { ThemeSwitch } from "@/components/theme-switch";
import { ConfigDrawer } from "@/components/config-drawer";
import { ProfileDropdown } from "@/components/profile-dropdown";
import { Main } from "@/components/layout/main";
import { Separator } from "@/components/ui/separator";
import { Form } from "@/components/ui/form";
import { WizardShell } from "@/components/wizard/wizard-shell";
// import { PasoPozo } from "../components/steps/paso-pozo";
import { PasoDatos } from "../components/steps/paso-datos";
import { PasoCambioEquipo } from "../components/steps/paso-cambio-equipo";
import { PasoPersonal } from "../components/steps/paso-personal";
import { useParams } from "@tanstack/react-router";
import { useMantenimientoFindByIdCompleto, useMantenimientoUpdateCompleto } from "../data/mantenimiento-hooks";
import { PozoInfo } from "../components/steps/pozo-info";
import { EditarSkeleton } from "../components/skeletons";
import { toast } from "sonner";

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

// function getMantenimientoBaseForm(
//     form: UseFormReturn<EditarMantenimientoDatos>
// ): UseFormReturn<MantenimientoBaseDatos> {
//     return {
//         ...form,
//         control: form.control as UseFormReturn<MantenimientoBaseDatos>['control'],
//     }
// }

export function EditarMantenimiento() {
    const { id } = useParams({ from: '/_authenticated/mantenimientos/editar/$id' })
    const wizard = useWizard(mantenimientoWizardSteps.map((s) => ({ ...s })));
    const copy = stepCopy[wizard.currentStep.id]

    const [pozoId, setPozoId] = useState<number | null>(null)
    const [trabajadorIds, setTrabajadorIds] = useState<number[]>([])
    const { isPending, isSuccess, isLoading, isFetching, isError, error, data: mantanimientoData } = useMantenimientoFindByIdCompleto(Number(id));
    const { mutateAsync: mantenimientoUpdate, isPending: isPendingUpdate } = useMantenimientoUpdateCompleto();

    useEffect(() => {
        console.log({
            id,
            isSuccess,
            isLoading,
            isFetching,
            isError,
            error,
            mantanimientoData,
        })
        setPozoId(Number(mantanimientoData?.idPozo))
    }, [
        id,
        isSuccess,
        isLoading,
        isFetching,
        isError,
        error,
        mantanimientoData,
    ])



    const datosForm = useForm({
        resolver: zodResolver(editarMantenimientoSchema),
        defaultValues: editarMantenimientoSchemaDatosDefaults
    })

    const datosControl = datosForm.control as unknown as Control<MantenimientoBaseDatos>
    const datosWatch = datosForm.watch as unknown as UseFormWatch<MantenimientoBaseDatos>
    const datosSetValue = datosForm.setValue as unknown as UseFormSetValue<MantenimientoBaseDatos>

    const handleTrabajadoresChange = (ids: number[]) => {
        setTrabajadorIds(ids)

        datosForm.setValue('idTrabajadores', ids, {
            shouldDirty: true,
            shouldValidate: true
        })
    }

    useEffect(() => {
        if (!mantanimientoData) return

        datosForm.reset({
            ...editarMantenimientoSchemaDatosDefaults,

            fecha: dayjs(mantanimientoData.fecha).format('YYYY-MM-DD'),
            horaInicio: mantanimientoData.horaInicio ?? '',
            horaFin: mantanimientoData.horaFin,
            idPozo: mantanimientoData.idPozo,
            idTipoMantenimiento: mantanimientoData.idTipoMantenimiento ?? 0,
            observaciones: mantanimientoData.observaciones,
            idMedicionMantenimiento: mantanimientoData.medicionMantenimiento?.id,
            medicionMantenimientoSave: {
                ...editarMantenimientoSchemaDatosDefaults.medicionMantenimientoSave,
                nivelEstatico: mantanimientoData.medicionMantenimiento?.nivelEstatico,
                profundidad: mantanimientoData.medicionMantenimiento?.profundidad,
                cantidadTubos: mantanimientoData.medicionMantenimiento?.cantidadTubos,
                diametroTubo: mantanimientoData.medicionMantenimiento?.diametroTubo,
                numeroImpulsores: mantanimientoData.medicionMantenimiento?.numeroImpulsores,
                amperaje: mantanimientoData.medicionMantenimiento?.amperaje,
                voltaje: mantanimientoData.medicionMantenimiento?.voltaje,
                caudalLps: mantanimientoData.medicionMantenimiento?.caudalLps,
            }

            // Aquí también cargas los campos exclusivos de edición:
            // idCambioEquipoBomba,
            // idCambioEquipoMotor,
            // idTrabajadores,
        })
    }, [mantanimientoData, datosForm.reset])

    useEffect(() => {
        if (!mantanimientoData?.trabajadores) return

        const ids = mantanimientoData.trabajadores
            .map((item) => item.idTrabajador)
            .filter((id): id is number => id !== null)

        setTrabajadorIds(ids)
        console.log(mantanimientoData, ids)

        datosForm.setValue('idTrabajadores', ids)
    }, [mantanimientoData, datosForm.setValue])

    // console.log('VALORES INICIALES:', datosForm.getValues());

    const isPozoStep = wizard.currentStep.id === 'pozo'
    const isDatosStep = wizard.currentStep.id === 'datos'
    const isEquipoStep = wizard.currentStep.id === 'equipo'
    const isPersonalStep = wizard.currentStep.id === 'personal'

    const handleNext = async () => {
        if (isPozoStep && pozoId == null) return

        if (isDatosStep) {
            const valid = await datosForm.trigger([
                'idTipoMantenimiento',
                'fecha',
                'horaInicio',
                'horaFin',
                'observaciones',
                'medicionMantenimientoSave.nivelEstatico',
                'medicionMantenimientoSave.profundidad',
                'medicionMantenimientoSave.cantidadTubos',
                'medicionMantenimientoSave.diametroTubo',
                'medicionMantenimientoSave.numeroImpulsores',
                'medicionMantenimientoSave.amperaje',
                'medicionMantenimientoSave.voltaje',
                'medicionMantenimientoSave.caudalLps',
            ])
            console.log(valid)
            if (!valid) return
        }

        if (isEquipoStep) {
            const valid = await datosForm.trigger([
                'cambioMotor',
                'cambioBomba',
                'cambioEquipoMotorSave',
                'cambioEquipoBombaSave',
            ])
            // console.log('VALIDACIÓN:', valid);
            // console.log('VALORES:', datosForm.getValues());
            // console.log('ERRORES:', datosForm.formState.errors);
            if (!valid) return
        }

        if (isPersonalStep) {
            const valid = await datosForm.trigger()
            // console.log('VALIDACIÓN:', valid);
            // console.log('VALORES:', datosForm.getValues());
            // console.log('ERRORES:', datosForm.formState.errors);
            console.log(valid)
            if (!valid) return
        }

        if (wizard.isLastStep) {
            const datos = datosForm.getValues();
            console.log('guardar', datos);

            await toast.promise(
                Promise.all([mantenimientoUpdate({
                    id: Number(id),
                    mantenimiento: datos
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
        }

        wizard.goNext()
    }

    return (<>
        <Header fixed>
            <Search className='me-auto' />
            <ThemeSwitch />
            <ConfigDrawer />
            <ProfileDropdown />
        </Header>

        <Main>
            <h1 className='mb-6 text-2xl font-bold tracking-tight'>
                Editar mantenimiento
            </h1>
            <Separator className='my-4 lg:my-6' />

            {isPending ? (
                <EditarSkeleton />
            ) : isError ? (
                <p className='text-sm text-destructive'>
                    No se pudo cargar el mantenimiento.
                </p>
            ) : (
            <Form {...datosForm}>
                <WizardShell
                    steps={mantenimientoWizardSteps.map((s) => ({ ...s }))}
                    statusOf={wizard.statusOf}
                    onSelectStep={wizard.goToStep}
                    stepTitle={copy.title}
                    stepDescription={copy.description}
                    isFirstStep={wizard.isFirstStep}
                    isLastStep={wizard.isLastStep}
                    isLoading={isPendingUpdate}
                    onBack={wizard.goBack}
                    onNext={handleNext}
                    nextDisabled={isPozoStep && pozoId == null}
                >
                    {isPozoStep && (
                        <PozoInfo pozo={mantanimientoData?.pozo} />
                    )}
                    {isDatosStep && <PasoDatos control={datosControl} /*datosForm={datosForm}*/ mantenimiento={mantanimientoData} />}
                    {isEquipoStep && <PasoCambioEquipo
                        pozoId={pozoId}
                        // datosForm={datosForm} 
                        control={datosControl}
                        watch={datosWatch}
                        setValue={datosSetValue}
                        setIdCambioEquipo={(tipo, id) => {
                            if (tipo === 'motor') {
                                datosForm.setValue('idCambioEquipoMotor', id)
                            } else {
                                datosForm.setValue('idCambioEquipoBomba', id)
                            }
                        }}
                        mantenimiento={mantanimientoData} />}
                    {isPersonalStep && <PasoPersonal trabajadorIds={trabajadorIds} onChange={handleTrabajadoresChange} setValue={datosSetValue} />}

                    {/* TODO: mismo patrón para los pasos restantes. */}
                    {!isPozoStep && !isDatosStep && !isEquipoStep && !isPersonalStep && (
                        <p className='text-sm text-muted-foreground'>
                            Formulario de "{copy.title}" — próximamente.
                        </p>
                    )}
                </WizardShell>
            </Form>
            )}
        </Main>
    </>)
}