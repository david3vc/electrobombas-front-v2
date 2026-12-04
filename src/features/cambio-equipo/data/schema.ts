import { z } from 'zod'

export const cambioEquipoRequestSchema = z.object({
    idMantenimiento: z.number().nullable(),
    idTipoEquipo: z.number().nullable(),
    motorMarcaActualAnterior: z.string().nullable(),
    motorMarcaActualNuevo: z.string().nullable(),
    serieAnterior: z.string().nullable(),
    serieNuevo: z.string().nullable(),
    hpAnterior: z.number().nullable(),
    hpNuevo: z.number().nullable(),
    rpmAnterior: z.number().nullable(),
    rpmNuevo: z.number().nullable(),
    observacion: z.string().nullable(),
    cambioMotor: z.boolean(),
    cambioBomba: z.boolean(),
})

export type CambioEquipoRequest = z.infer<typeof cambioEquipoRequestSchema>

export const cambioEquipoRequestDatosDefaults: CambioEquipoRequest  = {
    idMantenimiento: null,
    idTipoEquipo: null,
    motorMarcaActualAnterior: null,
    motorMarcaActualNuevo: null,
    serieAnterior: null,
    serieNuevo: null,
    hpAnterior: null,
    hpNuevo: null,
    rpmAnterior: null,
    rpmNuevo: null,
    observacion: null,
    cambioMotor: false,
    cambioBomba: false,
}   

export const cambioEquipoResponseSchema = z.object({
    id: z.number(),
    idMantenimiento: z.number().nullable(),
    idTipoEquipo: z.number().nullable(),
    motorMarcaActualAnterior: z.string().nullable(),
    motorMarcaActualNuevo: z.string().nullable(),
    serieAnterior: z.string().nullable(),
    serieNuevo: z.string().nullable(),
    hpAnterior: z.number().nullable(),
    hpNuevo: z.number().nullable(),
    rpmAnterior: z.number().nullable(),
    rpmNuevo: z.number().nullable(),
    observacion: z.string().nullable(),
    estado: z.boolean(),
})

export type CambioEquipoResponse = z.infer<typeof cambioEquipoResponseSchema>

const cambioEquipoDetalleSchema = z.object({
    marcaAnterior: z.string().nullable(),
    marcaNueva: z.string().nullable(),
    serieAnterior: z.string().nullable(),
    serieNueva: z.string().nullable(),
    hpAnterior: z.number().nullable(),
    hpNuevo: z.number().nullable(),
    rpmAnterior: z.number().nullable(),
    rpmNuevo: z.number().nullable(),
    observacion: z.string().nullable(),
})
export type CambioEquipoDetalle = z.infer<typeof cambioEquipoDetalleSchema>

// Los campos "nuevo" solo son obligatorios si el checkbox de esa
// sección está marcado — de ahí el superRefine en vez de required
// directo en cambioEquipoDetalleSchema (que también se usa para leer
// los valores "anterior", que sí pueden venir vacíos sin problema).
export const mantenimientoEquipoSchema = z
    .object({
        cambioMotor: z.boolean(),
        cambioBomba: z.boolean(),
        motor: cambioEquipoRequestSchema,
        bomba: cambioEquipoRequestSchema,
    })
    .superRefine((data, ctx) => {
        if (data.cambioMotor && !data.motor.serieNuevo) {
            ctx.addIssue({
                code: 'custom',
                path: ['motor', 'serieNueva'],
                message: 'La serie nueva es obligatoria',
            })
        }
        if (data.cambioBomba && !data.bomba.serieNuevo) {
            ctx.addIssue({
                code: 'custom',
                path: ['bomba', 'serieNueva'],
                message: 'La serie nueva es obligatoria',
            })
        }
    })
export type MantenimientoEquipo = z.infer<typeof mantenimientoEquipoSchema>