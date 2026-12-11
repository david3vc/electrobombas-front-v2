
import { ConfigDrawer } from "@/components/config-drawer";
import { Header } from "@/components/layout/header";
import { Main } from "@/components/layout/main";
import { ProfileDropdown } from "@/components/profile-dropdown";
import { Search } from "@/components/search";
import { ThemeSwitch } from "@/components/theme-switch";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
    ArrowLeft,
    Pencil,
    UserRound,
} from "lucide-react";
import { Link, useParams } from "@tanstack/react-router";
import dayjs from "dayjs";
import {
    useMantenimientoFindByIdCompleto,
} from "../data/mantenimiento-hooks";
import { TablaComunFilter } from "@/lib/tabla-comun-schema";
import { TrabajadorResponse } from "@/features/trabajadores/data/schema";
import { CambioEquipoResponse } from "@/features/cambio-equipo/data/schema";
import { PozoResponse } from "@/features/pozos/data/schema";
import { CODIGO_TIPO_EQUIPO_BOMBA, CODIGO_TIPO_EQUIPO_MOTOR } from "@/lib/constants";
import { useState } from "react";
import { useTablaComunFindAllByIds } from "@/lib/use-tabla-comun";
import { CardSkeleton, DetalleSkeleton } from "../components/skeletons";

// Formatea valores evitando mostrar undefined o null.
function formatValue(value: unknown, suffix = "") {
    if (value === null || value === undefined || value === "") {
        return "-";
    }

    return `${value}${suffix}`;
}

// Fila reutilizable para mostrar etiquetas y valores.
function DetailRow({
    label,
    value,
}: {
    label: string;
    value: React.ReactNode;
}) {
    return (
        <div className="flex items-start justify-between gap-4 text-sm">
            <span className="text-muted-foreground">{label}:</span>
            <span className="text-right font-semibold text-foreground">
                {value ?? "-"}
            </span>
        </div>
    );
}

// Sección de mediciones.
function MedicionesSection({ medicion }: { medicion: any }) {
    const items = [
        { label: "Nivel estático", value: formatValue(medicion?.nivelEstatico, " m") },
        { label: "Profundidad", value: formatValue(medicion?.profundidad, " m") },
        { label: "Cantidad tubos", value: formatValue(medicion?.cantidadTubos) },
        { label: "Diámetro del tubo", value: formatValue(medicion?.diametroTubo, '"') },
        { label: "N.° impulsores", value: formatValue(medicion?.numeroImpulsores) },
        { label: "Amperaje", value: formatValue(medicion?.amperaje, " A") },
        { label: "Voltaje", value: formatValue(medicion?.voltaje, " V") },
        { label: "Caudal", value: formatValue(medicion?.caudalLps, " L/s") },
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">
                    Mediciones
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {items.map((item) => (
                        <DetailRow
                            key={item.label}
                            label={item.label}
                            value={item.value}
                        />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

// Sección de cambios de equipos.
function EquipoCambioCard({
    titulo,
    cambio,
    equipoActual,
}: {
    titulo: string;
    cambio: any;
    equipoActual: {
        serie?: string | number | null;
        hp?: number | null;
        rpm?: number | null;
    };
}) {
    const huboCambio = !!cambio;

    return (
        <div className="rounded-lg border p-4">
            <div className="mb-4 flex items-center justify-between">
                <h4 className="font-semibold text-sm">
                    {titulo}
                </h4>

                <span
                    className={`rounded-md px-2 py-1 text-xs font-medium ${huboCambio
                        ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                        : "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                        }`}
                >
                    {huboCambio ? "Reemplazado" : "Sin cambios"}
                </span>
            </div>

            {huboCambio ? (
                <div className="space-y-3">
                    <DetailRow
                        label="Serie anterior"
                        value={formatValue(cambio.serieAnterior)}
                    />

                    <DetailRow
                        label="Serie nueva"
                        value={formatValue(cambio.serieNueva)}
                    />

                    <DetailRow
                        label="HP"
                        value={
                            <>
                                {formatValue(cambio.hpAnterior)}
                                {" → "}
                                {formatValue(cambio.hpNuevo)}
                            </>
                        }
                    />

                    {cambio.rpmAnterior != null && (
                        <DetailRow
                            label="RPM"
                            value={
                                <>
                                    {formatValue(cambio.rpmAnterior)}
                                    {" → "}
                                    {formatValue(cambio.rpmNuevo)}
                                </>
                            }
                        />
                    )}

                    {cambio.observaciones && (
                        <div className="border-t pt-3">
                            <p className="mb-1 text-xs text-muted-foreground">
                                Observaciones del cambio
                            </p>
                            <p className="text-sm">
                                {cambio.observaciones}
                            </p>
                        </div>
                    )}
                </div>
            ) : (
                <div className="space-y-3">
                    <DetailRow
                        label="Serie"
                        value={formatValue(equipoActual.serie)}
                    />

                    {equipoActual.hp != null && (
                        <DetailRow
                            label="HP"
                            value={formatValue(equipoActual.hp)}
                        />
                    )}

                    {equipoActual.rpm != null && (
                        <DetailRow
                            label="RPM"
                            value={formatValue(equipoActual.rpm)}
                        />
                    )}

                    <p className="border-t pt-3 text-xs text-muted-foreground">
                        Se conservó el equipo instalado.
                    </p>
                </div>
            )}
        </div>
    );
}

function CambiosEquipoSection({
    cambios,
    pozo,
}: {
    cambios: CambioEquipoResponse[];
    pozo: PozoResponse | null;
}) {
    const [searchFilterTipoEquipoMotor] = useState<TablaComunFilter>({
        idTabla: null,
        idFila: null,
        codigo: CODIGO_TIPO_EQUIPO_MOTOR,
    })
    const [searchFilterTipoEquipoBomba] = useState<TablaComunFilter>({
        idTabla: null,
        idFila: null,
        codigo: CODIGO_TIPO_EQUIPO_BOMBA,
    })
    const { data: tipoEquipoMotorArray, isPending: isPendingMotor } = useTablaComunFindAllByIds(searchFilterTipoEquipoMotor)
    const { data: tipoEquipoBombaArray, isPending: isPendingBomba } = useTablaComunFindAllByIds(searchFilterTipoEquipoBomba)

    const [tipoEquipoMotor] = tipoEquipoMotorArray ?? [];
    const [tipoEquipoBomba] = tipoEquipoBombaArray ?? [];

    const motor = cambios.find((e) => e.idTipoEquipo === tipoEquipoMotor?.id);

    // const motor = cambios?.find(
    //     (x) => x.tipoEquipo?.descripcion?.toLowerCase() === "motor"
    // );

    const bomba = cambios.find(e => e.idTipoEquipo === tipoEquipoBomba?.id);
    // const bomba = cambios?.find(
    //     (x) => x.tipoEquipo?.descripcion?.toLowerCase() === "bomba"
    // );

    if (isPendingMotor || isPendingBomba) return <CardSkeleton />;

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">
                    Cambios de equipo
                </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
                <EquipoCambioCard
                    titulo="Motor"
                    cambio={motor}
                    equipoActual={{
                        serie: pozo?.serieMotorActual,
                        hp: pozo?.hpActual,
                        rpm: pozo?.rpmActual,
                    }}
                />

                <EquipoCambioCard
                    titulo="Bomba"
                    cambio={bomba}
                    equipoActual={{
                        serie: pozo?.serieBombaActual,
                    }}
                />
            </CardContent>
        </Card>
    );
}

// Sección de trabajadores.
function PersonalSection({ trabajadores }: { trabajadores: TrabajadorResponse[] }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">
                    Personal
                </CardTitle>
            </CardHeader>
            <CardContent>
                {trabajadores?.length > 0 ? (
                    <div className="space-y-4">
                        {trabajadores.map((item, index) => {
                            const trabajador = item.trabajador;

                            return (
                                <div
                                    key={item.id ?? trabajador?.id ?? index}
                                    className="flex items-center gap-3"
                                >
                                    <div className="flex size-9 items-center justify-center rounded-full bg-muted">
                                        <UserRound className="size-4 text-muted-foreground" />
                                    </div>
                                    <span className="text-sm font-medium">
                                        {/* {trabajador?.nombres ?? "-"}{" "}
                                        {trabajador?.apellidos ?? ""} */}
                                        {trabajador?.descripcion ?? "-"}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <p className="text-sm text-muted-foreground">
                        No hay personal registrado.
                    </p>
                )}
            </CardContent>
        </Card>
    );
}

export function DetalleMantenimiento() {
    const { id } = useParams({
        from: "/_authenticated/mantenimientos/detalle/$id",
    });

    const { data: mantenimientoData, isPending, isError } =
        useMantenimientoFindByIdCompleto(Number(id));

    const mantenimiento = mantenimientoData;
    const pozo = mantenimiento?.pozo;

    const fecha = mantenimiento?.fecha
        ? dayjs(mantenimiento.fecha).format("DD/MM/YYYY")
        : "-";

    const horaInicio = mantenimiento?.horaInicio;

    const horaFin = mantenimiento?.horaFin;

    return (
        <>
            <Header fixed>
                <Search className="me-auto" />
                <ThemeSwitch />
                <ConfigDrawer />
                <ProfileDropdown />
            </Header>

            <Main>
                {isPending ? (
                    <DetalleSkeleton />
                ) : isError ? (
                    <p className="text-sm text-destructive">
                        No se pudo cargar el mantenimiento.
                    </p>
                ) : (<>
                {/* Encabezado */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Link
                                to="/mantenimientos"
                                className="hover:text-primary"
                            >
                                Mantenimientos
                            </Link>
                            <span>/</span>
                            <span>Detalle del mantenimiento</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <Button
                                variant="ghost"
                                size="icon"
                                asChild
                            >
                                <Link to="/mantenimientos">
                                    <ArrowLeft className="size-5" />
                                </Link>
                            </Button>

                            <div>
                                <h1 className="text-2xl font-bold tracking-tight">
                                    Mantenimiento del {fecha} - Pozo {pozo?.numero ?? "-"}
                                </h1>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Button variant="outline" asChild>
                            <Link
                                to="/mantenimientos/editar/$id"
                                params={{ id: String(id) }}
                            >
                                <Pencil className="mr-2 size-4" />
                                Editar mantenimiento
                            </Link>
                        </Button>
                    </div>
                </div>

                <Separator className="mb-6" />

                {/* Datos generales */}
                <Card className="mb-5">
                    <CardContent className="grid gap-5 p-5 sm:grid-cols-2 lg:grid-cols-4">
                        <DetailRow
                            label="Tipo de mantenimiento"
                            value={mantenimiento?.tipoMantenimiento?.descripcion}
                        />
                        <DetailRow
                            label="Fecha"
                            value={fecha}
                        />
                        <DetailRow
                            label="Hora inicio"
                            value={horaInicio}
                        />
                        <DetailRow
                            label="Hora término"
                            value={horaFin}
                        />
                    </CardContent>
                </Card>

                {/* Información detallada */}
                <div className="grid gap-5 lg:grid-cols-3">
                    <MedicionesSection
                        medicion={mantenimiento?.medicionMantenimiento}
                    />

                    <CambiosEquipoSection
                        cambios={mantenimiento?.cambioEquipos ?? []} pozo={pozo ?? null}
                    />

                    <PersonalSection
                        trabajadores={mantenimiento?.trabajadores ?? []}
                    />
                </div>

                {/* Observaciones */}
                <Card className="mt-5">
                    <CardHeader>
                        <CardTitle className="text-base">
                            Observaciones
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="whitespace-pre-wrap text-sm text-muted-foreground">
                            {mantenimiento?.observaciones || "Sin observaciones registradas."}
                        </p>
                    </CardContent>
                </Card>
                </>)}
            </Main>
        </>
    );
}
