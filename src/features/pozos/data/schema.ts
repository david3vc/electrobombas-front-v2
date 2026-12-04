import { z } from 'zod'
import { recordStateSchema } from '@/lib/record-state-schema'
import { tablaComunResponseSchema } from '@/lib/tabla-comun-response-schema'
import { medicionMantenimientoResponseSchema } from '@/features/medicion-mantenimientos/data/schema'

// --- Genéricos reutilizables por cualquier feature paginado ---
// (si migras Mantenimientos u otro módulo paginado, muévelos a
// src/lib/pagination-schema.ts para no repetirlos)

// export const recordStateSchema = z.object({
//   value: z.boolean(),
//   label: z.string(),
//   color: z.string(),
// })
// export type RecordState = z.infer<typeof recordStateSchema>

// export const paginationResponseSchema = <T extends z.ZodTypeAny>(
//   itemSchema: T
// ) =>
//   z.object({
//     from: z.number(),
//     to: z.number(),
//     perPage: z.number(),
//     currentPage: z.number(),
//     lastPage: z.number(),
//     total: z.number(),
//     data: z.array(itemSchema),
//   })

// export interface PaginationRequest<TFilter> {
//   page: number
//   perPage: number
//   filter?: TFilter
// }

// --- Pozo ---

// const tablaComunResponseSchema = z.object({
//   id: z.number(),
//   idTabla: z.number(),
//   idFila: z.number(),
//   codigo: z.string().nullable(),
//   descripcion: z.string().nullable(),
// })

export const pozoResponseSchema = z.object({
    id: z.number(),
    numero: z.string().nullable(),
    marca: z.string().nullable(),
    diametro: z.number().nullable(),
    hpActual: z.number().nullable(),
    rpmActual: z.number().nullable(),
    serieMotorActual: z.string().nullable(),
    serieBombaActual: z.string().nullable(),
    idUbicacion: z.number().nullable(),
    estado: z.boolean(),
    ubicacion: tablaComunResponseSchema.nullable(),
    // recordState no viene del backend: se calcula en el service
    // a partir de `estado` (ver pozo-service.ts), igual que en el
    // proyecto viejo con getRecordState().
    recordState: recordStateSchema.optional(),
    ultimoMantenimiento: medicionMantenimientoResponseSchema.nullable()
})

export type PozoResponse = z.infer<typeof pozoResponseSchema>

export const pozoRequestSchema = z.object({
    numero: z.string().min(1, 'El numero es obligatorio'),
    marca: z.string().nullable(),
    diametro: z.number().nullable(),
    hpActual: z.number().nullable(),
    rpmActual: z.number().nullable(),
    serieMotorActual: z.string().nullable(),
    serieBombaActual: z.string().nullable(),
    idUbicacion: z.number().nullable(),
})

export type PozoRequest = z.infer<typeof pozoRequestSchema>

export interface PozoFilter {
    numero: string | null
    busqueda: string | null
    // marca: string | null
    // diametro: number | null
    // hpActual: number | null
    // rpmActual: number | null
    // serieMotorActual: string | null
    // serieBombaActual: string | null
    // estado: boolean | null
}

// TODO: reemplazar por un catálogo real (tabla_comun filtrada por
// id_tabla = "ubicacion") cuando migremos el módulo de Catálogos —
// mismo TODO que tiposMantenimientoPlaceholder en
// features/mantenimientos/data/schema.ts.
export const ubicacionesPlaceholder = [
    { id: 1, descripcion: 'Médano' },
    { id: 2, descripcion: 'Huaca' },
    { id: 3, descripcion: 'Sector Norte' },
]
