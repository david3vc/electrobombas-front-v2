// import { tablaComunResponseSchema } from '@/lib/tabla-comun-response-schema'
import { tablaComunResponseSchema } from '@/lib/tabla-comun-schema'
import { z } from 'zod'

// TODO: reemplazar por el schema/service/hooks reales cuando migremos
// el módulo de Trabajadores (visto en el sidebar del mockup de
// referencia — mismo patrón que Pozos: schema.ts + *-service.ts +
// *-hooks.ts). Por ahora solo lo necesitamos para el paso 5 del
// wizard de mantenimientos.
export const trabajadorResponseSchema = z.object({
    id: z.number(),
    idTrabajador: z.number(),
    idMantenimiento: z.number(),
    nombreCompleto: z.string().optional(),
    estado: z.boolean(),
    trabajador: tablaComunResponseSchema.nullable().optional()
})
export type TrabajadorResponse = z.infer<typeof trabajadorResponseSchema>

export const trabajadoresPlaceholder: TrabajadorResponse[] = [
    { id: 0, idMantenimiento: 0, idTrabajador: 1, nombreCompleto: 'Lorenzo Tejada', estado: true },
    { id: 0, idMantenimiento: 0, idTrabajador: 2, nombreCompleto: 'Licza Alfaro', estado: true },
    { id: 0, idMantenimiento: 0, idTrabajador: 3, nombreCompleto: 'Alex Zapata', estado: true },
    { id: 0, idMantenimiento: 0, idTrabajador: 4, nombreCompleto: 'Montanzo Sernaque', estado: true },
    { id: 0, idMantenimiento: 0, idTrabajador: 5, nombreCompleto: 'Vera GCL', estado: true },
    { id: 0, idMantenimiento: 0, idTrabajador: 6, nombreCompleto: 'Miguel Paredes', estado: true },
    { id: 0, idMantenimiento: 0, idTrabajador: 7, nombreCompleto: 'Juan Carlos Ríos', estado: true },
]

export const mantenimientoTrabajadorRequestSchema = z.object({
    idTrabajador: z.number().nullable(),
    idMantenimiento: z.number().nullable(),
})

export type MantenimientoTrabajadorRequest = z.infer<typeof mantenimientoTrabajadorRequestSchema>

export const mantenimientoTrabajadorResponseSchema = z.object({
    id: z.number(),
    idTrabajador: z.number().nullable(),
    idMantenimiento: z.number().nullable(),
    estado: z.boolean()
})

export type MantenimientoTrabajadorResponse = z.infer<typeof mantenimientoTrabajadorResponseSchema>

export const mantenimientoTrabajadorRequestDatosDefaults: MantenimientoTrabajadorRequest  = {
    idTrabajador: null,
    idMantenimiento: null,
}   
