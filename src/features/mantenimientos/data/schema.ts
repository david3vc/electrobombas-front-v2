import { z } from 'zod'
import { recordStateSchema } from '@/lib/record-state-schema'
import { tablaComunResponseSchema } from '@/lib/tabla-comun-response-schema'
import { pozoResponseSchema } from '@/features/pozos/data/schema'
import { medicionMantenimientoRequestDatosDefaults, medicionMantenimientoRequestSchema, medicionMantenimientoResponseSchema } from '@/features/medicion-mantenimientos/data/schema'
import { cambioEquipoRequestDatosDefaults, cambioEquipoRequestSchema, cambioEquipoResponseSchema, mantenimientoEquipoSchema } from '@/features/cambio-equipo/data/schema'
import { mantenimientoTrabajadorRequestDatosDefaults, mantenimientoTrabajadorRequestSchema, trabajadorResponseSchema } from '@/features/trabajadores/data/schema'

export const mantenimientoResponseSchema = z.object({
    id: z.number(),
    fecha: z.string().nullable(),
    horaInicio: z.string().nullable(),
    horaFin: z.string().nullable(),
    idPozo: z.number().nullable(),
    idTipoMantenimiento: z.number().nullable(),
    observaciones: z.string().nullable(),
    estado: z.boolean(),
    cambioEquipos: cambioEquipoResponseSchema.array().nullable().optional(),
    medicionMantenimiento: medicionMantenimientoResponseSchema.nullable().optional(),
    pozo: pozoResponseSchema.nullable(),
    tipoMantenimiento: tablaComunResponseSchema.nullable(),
    trabajadores: trabajadorResponseSchema.array().nullable().optional(),
    recordState: recordStateSchema,
})

export type MantenimientoResponse = z.infer<typeof mantenimientoResponseSchema>

export const mantenimientoRequestSchema = z.object({
    fecha: z.string().nullable(),
    horaInicio: z.string().nullable(),
    horaFin: z.string().nullable(),
    idPozo: z.number().nullable(),
    idTipoMantenimiento: z.number().nullable(),
    observaciones: z.string().nullable(),
})

export type MantenimientoRequest = z.infer<typeof mantenimientoRequestSchema>

export interface MantenimientoFilter {
    // fecha: Date | null
    // horaInicio: string | null
    // horaFin: string | null
    // idPozo: number | null
    // idTipoMantenimiento: number | null
    // observaciones: string | null
    // estado: boolean | null
}

// Campos que edita el paso 2 del wizard ("Datos del mantenimiento").
// `idPozo` (paso 1) y el resto de entidades hijas (mediciones, cambio
// de equipo, personal) NO van aquí — cada paso tiene su propio
// schema, y se combinan recién al armar el payload final en
// mantenimiento-service.ts (siguiente entrega).
export const mantenimientoDatosSchema = z.object({
    idTipoMantenimiento: z.number({
        error: 'Selecciona un tipo de mantenimiento',
    }),
    // <input type="date"> entrega "YYYY-MM-DD" como string — se
    // convierte a Date recién al armar el payload para el backend.
    fecha: z.string().min(1, 'La fecha es obligatoria'),
    horaInicio: z.string().min(1, 'La hora de inicio es obligatoria'),
    horaTermino: z.string().nullable(),
    observaciones: z.string().nullable(),
})
export type MantenimientoDatos = z.infer<typeof mantenimientoDatosSchema>

export const mantenimientoDatosDefaults: MantenimientoDatos = {
    idTipoMantenimiento: undefined as unknown as number,
    fecha: '',
    horaInicio: '',
    horaTermino: null,
    observaciones: null,
}

// TODO: reemplazar por un catálogo real (tabla_comun filtrada por
// id_tabla = "tipo_mantenimiento") cuando migremos el módulo de
// Catálogos — ver src/lib/tabla-comun-schema.ts.
export const tiposMantenimientoPlaceholder = [
    { id: 1, descripcion: 'Desmontaje' },
    { id: 2, descripcion: 'Montaje' },
    { id: 3, descripcion: 'Inspección' },
]


// export const nuevoMantenimientoSchema = z.object({
//     fecha: z.string(),
//     horaInicio: z.string(),
//     horaFin: z.string().nullable(),
//     idPozo: z.number().nullable(),
//     idTipoMantenimiento: z.number(),
//     observaciones: z.string().nullable(),
//     cambioMotor: z.boolean(),
//     cambioBomba: z.boolean(),
//     medicionMantenimientoSave: medicionMantenimientoRequestSchema,
//     cambioEquipoMotorSave: cambioEquipoRequestSchema,
//     cambioEquipoBombaSave: cambioEquipoRequestSchema,
//     mantenimientoTrabajadoresSave: mantenimientoTrabajadorRequestSchema.array(),
// })
// export type NuevoMantenimientoDatos = z.infer<typeof nuevoMantenimientoSchema>

export const nuevoMantenimientoSchemaDatosDefaults: NuevoMantenimientoDatos = {
    idTipoMantenimiento: undefined as unknown as number,
    fecha: '',
    horaInicio: '',
    horaFin: '',
    observaciones: null,
    idPozo: null,
    cambioMotor: false,
    cambioBomba: false,
    medicionMantenimientoSave: medicionMantenimientoRequestDatosDefaults,
    cambioEquipoBombaSave: cambioEquipoRequestDatosDefaults,
    cambioEquipoMotorSave: cambioEquipoRequestDatosDefaults,
    mantenimientoTrabajadoresSave: []
}

// export const editarMantenimientoSchema = z.object({
//     fecha: z.string(),
//     horaInicio: z.string(),
//     horaFin: z.string().nullable(),
//     idPozo: z.number().nullable(),
//     idTipoMantenimiento: z.number(),
//     observaciones: z.string().nullable(),
//     cambioMotor: z.boolean(),
//     cambioBomba: z.boolean(),
//     idCambioEquipoBomba: z.number(),
//     idCambioEquipoMotor: z.number(),
//     medicionMantenimientoSave: medicionMantenimientoRequestSchema,
//     cambioEquipoMotorSave: cambioEquipoRequestSchema,
//     cambioEquipoBombaSave: cambioEquipoRequestSchema,
//     mantenimientoTrabajadoresSave: mantenimientoTrabajadorRequestSchema.array(),
//     idTrabajadores: z.array(z.number())
// })

// export type EditarMantenimientoDatos = z.infer<typeof editarMantenimientoSchema>

export const editarMantenimientoSchemaDatosDefaults: EditarMantenimientoDatos = {
    idTipoMantenimiento: undefined as unknown as number,
    idCambioEquipoBomba: null,
    idCambioEquipoMotor: null,
    idMedicionMantenimiento: null,
    idTrabajadores: [],
    fecha: '',
    horaInicio: '',
    horaFin: '',
    observaciones: null,
    idPozo: null,
    cambioMotor: false,
    cambioBomba: false,
    medicionMantenimientoSave: medicionMantenimientoRequestDatosDefaults,
    cambioEquipoBombaSave: cambioEquipoRequestDatosDefaults,
    cambioEquipoMotorSave: cambioEquipoRequestDatosDefaults,
    mantenimientoTrabajadoresSave: []
}


export const mantenimientoBaseSchema = z.object({
    fecha: z.string(),
    horaInicio: z.string(),
    horaFin: z.string().nullable(),
    idPozo: z.number().nullable(),
    idTipoMantenimiento: z.number(),
    observaciones: z.string().nullable(),
    cambioMotor: z.boolean(),
    cambioBomba: z.boolean(),
    medicionMantenimientoSave: medicionMantenimientoRequestSchema,
    cambioEquipoMotorSave: cambioEquipoRequestSchema,
    cambioEquipoBombaSave: cambioEquipoRequestSchema,
    mantenimientoTrabajadoresSave: mantenimientoTrabajadorRequestSchema.array(),
})

export const nuevoMantenimientoSchema = mantenimientoBaseSchema

export const editarMantenimientoSchema = mantenimientoBaseSchema.extend({
    idCambioEquipoBomba: z.number().nullable(),
    idCambioEquipoMotor: z.number().nullable(),
    idMedicionMantenimiento: z.number().nullable(),
    idTrabajadores: z.array(z.number()),
})

export type MantenimientoBaseDatos = z.infer<typeof mantenimientoBaseSchema>
export type NuevoMantenimientoDatos = z.infer<typeof nuevoMantenimientoSchema>
export type EditarMantenimientoDatos = z.infer<typeof editarMantenimientoSchema>

// const cambioEquipoDetalleDefaults: CambioEquipoDetalle = {
//     marcaAnterior: null,
//     marcaNueva: null,
//     serieAnterior: null,
//     serieNueva: null,
//     hpAnterior: null,
//     hpNuevo: null,
//     rpmAnterior: null,
//     rpmNuevo: null,
//     observacion: null,
// }

// export const mantenimientoEquipoDefaults: MantenimientoEquipo = {
//     cambioMotor: false,
//     cambioBomba: false,
//     motor: cambioEquipoDetalleDefaults,
//     bomba: cambioEquipoDetalleDefaults,
// }