import { z } from 'zod'

export const medicionMantenimientoResponseSchema = z.object({
    id: z.number(),
    idMantenimiento: z.number().nullable(),
    nivelEstatico: z.number().nullable(),
    profundidad: z.number().nullable(),
    cantidadTubos: z.number().nullable(),
    diametroTubo: z.number().nullable(),
    voltaje: z.number().nullable(),
    amperaje: z.number().nullable(),
    caudalLps: z.number().nullable(),
    numeroImpulsores: z.number().nullable(),
    estado: z.boolean(),
})

export type MedicionMantenimientoResponse = z.infer<typeof medicionMantenimientoResponseSchema>

export const medicionMantenimientoRequestSchema = z.object({
    idMantenimiento: z.number().nullable(),
    nivelEstatico: z.number().nullable(),
    profundidad: z.number().nullable(),
    cantidadTubos: z.number().nullable(),
    diametroTubo: z.number().nullable(),
    voltaje: z.number().nullable(),
    amperaje: z.number().nullable(),
    caudalLps: z.number().nullable(),
    numeroImpulsores: z.number().nullable(),
})    

export type MedicionMantenimientoRequest = z.infer<typeof medicionMantenimientoRequestSchema>

export const medicionMantenimientoRequestDatosDefaults: MedicionMantenimientoRequest  = {
    idMantenimiento: null,
    nivelEstatico: null,
    profundidad: null,
    cantidadTubos: null,
    diametroTubo: null,
    voltaje: null,
    amperaje: null,
    caudalLps: null,
    numeroImpulsores: null,
}   

