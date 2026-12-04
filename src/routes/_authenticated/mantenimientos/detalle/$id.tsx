import { DetalleMantenimiento } from '@/features/mantenimientos/detalle'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_authenticated/mantenimientos/detalle/$id',
)({
  component: DetalleMantenimiento,
})

function RouteComponent() {
  return <div>Hello "/_authenticated/mantenimientos/detalle/$id"!</div>
}
