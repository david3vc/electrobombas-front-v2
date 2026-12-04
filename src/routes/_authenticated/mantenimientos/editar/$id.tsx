import { EditarMantenimiento } from '@/features/mantenimientos/editar'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
    '/_authenticated/mantenimientos/editar/$id'
)({
    component: EditarMantenimiento,
})
