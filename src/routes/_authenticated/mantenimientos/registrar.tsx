import { createFileRoute } from '@tanstack/react-router'
import { NuevoMantenimiento } from '@/features/mantenimientos/nuevo'

export const Route = createFileRoute(
    '/_authenticated/mantenimientos/registrar'
)({
    component: NuevoMantenimiento,
})
